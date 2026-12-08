import { Account, CairoBytes31, CallData, cairo, hash, num, type RpcProvider } from '../src';
import { Falcon512Signer, falcon512 } from '../src/falcon';
import { ownershipAcceptanceHash } from '../src/falcon/oz/ownership';
import {
  CONTRACTS,
  adaptAccountIfDevnet,
  createTestProvider,
  describeIfDevnet,
  devnetFeeTokenAddress,
  getTestAccount,
} from './config';

// Built from __mocks__/cairo/falcon512Account/OZfalcon512PoseidonCode.tar.gz with
// `scarb --release build` (Scarb 2.22.0, Sierra 1.10.0).
const POSEIDON_CLASS_HASH = '0x024c8f3dfa5425b4436f859316920f738fdddcc96d42a5c3ed174e084ad20b93';
const options = { accountType: 'poseidon' } as const;
// The account checks a Falcon signature on-chain: every fee estimate must run this validation.
const withValidation = { skipValidate: false };
// On the devnet, the deployment and the key change cost far less than 1 STRK.
const FUNDING = 10n ** 18n;
const VALID = CairoBytes31.fromText('VALID').toBigInt(); // starknet::VALIDATED

describeIfDevnet("Falcon-512 account 'poseidon', signed by Falcon512Signer", () => {
  let provider: RpcProvider;
  let account: Account;
  let falconAccount: Account;
  const falconSigner = new Falcon512Signer(falcon512.generateKeyPair().secretKey, options);
  const newSigner = new Falcon512Signer(falcon512.generateKeyPair().secretKey, options);

  /** What the account answers to `is_valid_signature(hash, signature)`. */
  const isValidSignature = async (msgHash: string, signature: string[]): Promise<bigint> => {
    const result = await provider.callContract({
      contractAddress: falconAccount.address,
      entrypoint: 'is_valid_signature',
      calldata: CallData.compile({ hash: msgHash, signature }),
    });
    return BigInt(result[0]);
  };

  beforeAll(async () => {
    provider = await createTestProvider();
    account = getTestAccount(provider);
  });

  test('DEPLOY_ACCOUNT signed with Falcon-512', async () => {
    const { sierra, casm } = CONTRACTS.Falcon512PoseidonAccountUpgradeable;
    const declared = await account.declareIfNot({ contract: sierra, casm });
    if (declared.transaction_hash) await provider.waitForTransaction(declared.transaction_hash);
    expect(num.toBigInt(declared.class_hash)).toBe(BigInt(POSEIDON_CLASS_HASH));

    const packedPublicKey = falconSigner.getPackedPublicKey();
    const constructorCalldata = CallData.compile({ public_key: packedPublicKey });
    expect(constructorCalldata[0]).toBe('29');
    const addressSalt = packedPublicKey[0];
    const address = hash.calculateContractAddressFromHash(
      addressSalt,
      POSEIDON_CLASS_HASH,
      constructorCalldata,
      0
    );
    const funding = await account.execute({
      contractAddress: devnetFeeTokenAddress,
      entrypoint: 'transfer',
      calldata: { recipient: address, amount: cairo.uint256(FUNDING) },
    });
    await provider.waitForTransaction(funding.transaction_hash);

    falconAccount = adaptAccountIfDevnet(new Account({ provider, address, signer: falconSigner }));
    const deployed = await falconAccount.deployAccount(
      {
        classHash: POSEIDON_CLASS_HASH,
        constructorCalldata,
        addressSalt,
        contractAddress: address,
      },
      withValidation
    );
    expect((await provider.waitForTransaction(deployed.transaction_hash)).isSuccess()).toBe(true);
  });

  test('set_public_key with signOwnershipAcceptance', async () => {
    const msgHash = ownershipAcceptanceHash(
      falconAccount.address,
      falconSigner.getPackedPublicKey()
    );
    const acceptance = await newSigner.signOwnershipAcceptance(
      falconAccount.address,
      falconSigner.getPackedPublicKey()
    );
    expect(acceptance).toHaveLength(61);
    // The account still holds the first key: the signature of the new key is not valid for it.
    expect(await isValidSignature(msgHash, acceptance)).toBe(0n);

    const { transaction_hash } = await falconAccount.execute(
      {
        contractAddress: falconAccount.address,
        entrypoint: 'set_public_key',
        calldata: CallData.compile({
          new_public_key: newSigner.getPackedPublicKey(),
          signature: acceptance,
        }),
      },
      withValidation
    );
    expect((await provider.waitForTransaction(transaction_hash)).isSuccess()).toBe(true);

    const stored = await provider.callContract({
      contractAddress: falconAccount.address,
      entrypoint: 'get_public_key',
    });
    expect(stored.map((x) => BigInt(x))).toEqual([
      29n,
      ...newSigner.getPackedPublicKey().map((x) => BigInt(x)),
    ]);
    // Now the account holds the new key: the same signature is valid on-chain.
    expect(await isValidSignature(msgHash, acceptance)).toBe(VALID);
  });
});
