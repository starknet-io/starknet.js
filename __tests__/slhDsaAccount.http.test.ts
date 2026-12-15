import { Account, CairoBytes31, CallData, cairo, num, type RpcProvider } from '../src';
import { SlhDsaSigner, slhDsa } from '../src/slh-dsa';
import { ownershipAcceptanceHash } from '../src/slh-dsa/ownership';
import testData from '../__mocks__/slhDsa/blake2sTestData.json';
import {
  CONTRACTS,
  adaptAccountIfDevnet,
  createTestProvider,
  describeIfDevnet,
  devnetFeeTokenAddress,
  getTestAccount,
} from './config';

// Built from __mocks__/cairo/slhDsaAccount/OZslhdsaBlake2sCode.tar.gz with `scarb --release build`
// (Scarb 2.22.0, Sierra 1.10.0).
const SLH_DSA_CLASS_HASH = '0x07447ab103ca93652ba42729ff22f60f68784a7b57ac4383b71be5a159b3bd9';
const options = { accountType: 'blake2s' } as const;

// A SLH-DSA signature takes about 10 s. To keep this file short, it signs twice only: the
// set_public_key transaction and its acceptance. The account is deployed through the UDC by the
// test account, and the transaction gets fixed resource bounds, so that no fee estimate signs it
// again. This transaction checks two SLH-DSA signatures (its own one in __validate__, and the
// acceptance in set_public_key): on starknet-devnet 0.12.0, about 90 M of L2 gas each. Its gas
// prices are 1 Gfri for each resource.
const RESOURCE_BOUNDS = {
  l1_gas: { max_amount: 0n, max_price_per_unit: 2n * 10n ** 9n },
  l2_gas: { max_amount: 400_000_000n, max_price_per_unit: 2n * 10n ** 9n },
  l1_data_gas: { max_amount: 1_000n, max_price_per_unit: 2n * 10n ** 9n },
};
// The max fee of this transaction is about 0.8 STRK: 2 STRK keep a margin.
const FUNDING = 2n * 10n ** 18n;
const VALID = CairoBytes31.fromText('VALID').toBigInt(); // starknet::VALIDATED

describeIfDevnet('SLH-DSA-BLAKE2s account, signed by SlhDsaSigner', () => {
  let provider: RpcProvider;
  let account: Account;
  let slhDsaAccount: Account;
  let signerA: SlhDsaSigner;
  let signerB: SlhDsaSigner;

  /** The key that the account stores, read with `get_public_key`: `[2, PK.seed, PK.root]`. */
  const storedKey = async (): Promise<bigint[]> => {
    const result = await provider.callContract({
      contractAddress: slhDsaAccount.address,
      entrypoint: 'get_public_key',
    });
    return result.map((x) => BigInt(x));
  };

  /** What the account answers to `is_valid_signature(hash, signature)`. */
  const isValidSignature = async (hash: string, signature: string[]): Promise<bigint> => {
    const result = await provider.callContract({
      contractAddress: slhDsaAccount.address,
      entrypoint: 'is_valid_signature',
      calldata: CallData.compile({ hash, signature }),
    });
    return BigInt(result[0]);
  };

  beforeAll(async () => {
    provider = await createTestProvider();
    account = getTestAccount(provider);
    signerA = new SlhDsaSigner(testData.secretKeyA, options);
    signerB = new SlhDsaSigner(testData.secretKeyB, options);
  });

  test('deployed through the UDC with key A, then funded', async () => {
    const { sierra, casm } = CONTRACTS.SlhDsaBlake2sAccountUpgradeable;
    const declared = await account.declareIfNot({ contract: sierra, casm });
    if (declared.transaction_hash) await provider.waitForTransaction(declared.transaction_hash);
    expect(num.toBigInt(declared.class_hash)).toBe(BigInt(SLH_DSA_CLASS_HASH));

    const constructorCalldata = CallData.compile({ public_key: signerA.getPackedPublicKey() });
    expect(constructorCalldata[0]).toBe('2');
    const deployed = await account.deployContract({
      classHash: SLH_DSA_CLASS_HASH,
      constructorCalldata,
    });
    slhDsaAccount = adaptAccountIfDevnet(
      new Account({ provider, address: deployed.contract_address, signer: signerA })
    );
    expect(await storedKey()).toEqual([2n, ...testData.packedPublicKeyA.map((x) => BigInt(x))]);

    const funding = await account.execute({
      contractAddress: devnetFeeTokenAddress,
      entrypoint: 'transfer',
      calldata: { recipient: slhDsaAccount.address, amount: cairo.uint256(FUNDING) },
    });
    await provider.waitForTransaction(funding.transaction_hash);
  });

  test('set_public_key signed by key A, with the acceptance of key B', async () => {
    const hash = ownershipAcceptanceHash(slhDsaAccount.address, signerA.getPackedPublicKey());
    const acceptance = await signerB.signOwnershipAcceptance(
      slhDsaAccount.address,
      signerA.getPackedPublicKey()
    );
    expect(acceptance).toHaveLength(491);
    expect(slhDsa.verify(acceptance, hash, testData.packedPublicKeyB, options)).toBe(true);
    // The account still holds key A: the signature of key B is not valid for it.
    expect(await isValidSignature(hash, acceptance)).toBe(0n);

    const { transaction_hash } = await slhDsaAccount.execute(
      {
        contractAddress: slhDsaAccount.address,
        entrypoint: 'set_public_key',
        calldata: CallData.compile({
          new_public_key: signerB.getPackedPublicKey(),
          signature: acceptance,
        }),
      },
      { resourceBounds: RESOURCE_BOUNDS, tip: 0 }
    );
    expect((await provider.waitForTransaction(transaction_hash)).isSuccess()).toBe(true);

    expect(await storedKey()).toEqual([2n, ...testData.packedPublicKeyB.map((x) => BigInt(x))]);
    // Now the account holds key B: the same signature is valid on-chain.
    expect(await isValidSignature(hash, acceptance)).toBe(VALID);
  });
});
