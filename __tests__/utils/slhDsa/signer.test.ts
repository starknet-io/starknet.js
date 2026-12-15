import {
  CallData,
  RPC,
  constants,
  hash,
  stark,
  transaction,
  typedData,
  type Call,
  type DeclareSignerDetails,
  type DeployAccountSignerDetails,
  type InvocationsSignerDetails,
} from '../../../src';
import { SlhDsaSigner } from '../../../src/slh-dsa';
import { feltsToBytes, hashToBytes } from '../../../src/slh-dsa/encoding';
import { ownershipAcceptanceHash } from '../../../src/slh-dsa/ownership';
import testData from '../../../__mocks__/slhDsa/blake2sTestData.json';
import { giftTypedData } from '../falcon/helpers/giftTypedData';

// A real signature takes about 10 s: here the engine signs nothing. Its `sign` is a spy that
// returns the stored signature, so that each test checks the message given to SLH-DSA and the felts
// returned. The real signature is tested on the devnet (__tests__/slhDsaAccount.http.test.ts).
const mockSign = jest.fn();
jest.mock('../../../src/slh-dsa/engine', () => {
  const actual = jest.requireActual('../../../src/slh-dsa/engine');
  return {
    ...actual,
    getEngine: () => ({
      ...actual.blake2sEngine,
      sign: (message: Uint8Array, secretKey: Uint8Array) => mockSign(message, secretKey),
    }),
  };
});

const options = { accountType: 'blake2s' } as const;
const accountAddress = '0x1234567890abcdef';
const resourceBounds = {
  l1_gas: { max_amount: 0n, max_price_per_unit: 50000000000000n },
  l2_gas: { max_amount: 120000000n, max_price_per_unit: 20000000000n },
  l1_data_gas: { max_amount: 1000n, max_price_per_unit: 100000n },
};
const v3Fields = {
  chainId: constants.StarknetChainId.SN_SEPOLIA,
  version: '0x3' as const,
  resourceBounds,
  tip: 0,
  paymasterData: [],
  accountDeploymentData: [],
  nonceDataAvailabilityMode: RPC.EDataAvailabilityMode.L1,
  feeDataAvailabilityMode: RPC.EDataAvailabilityMode.L1,
};

/** The message that SLH-DSA must receive for a hash: the hash as 32 big-endian bytes. */
const messageOf = (msgHash: string): Uint8Array => hashToBytes(BigInt(msgHash));
/** The message given to the spy by the last signature. */
const lastMessage = (): Uint8Array => mockSign.mock.calls[mockSign.mock.calls.length - 1][0];

describe('SlhDsaSigner', () => {
  let signer: SlhDsaSigner;

  beforeAll(() => {
    signer = new SlhDsaSigner(testData.secretKeyA, options);
    const storedSignature = feltsToBytes(
      testData.signatureA.map((x) => BigInt(x)),
      'signature'
    );
    mockSign.mockImplementation(() => storedSignature);
  });

  test('the constructor requires the options', () => {
    // @ts-expect-error the options are required
    expect(() => new SlhDsaSigner(testData.secretKeyA)).toThrow(
      'SLH-DSA: options with an accountType are required'
    );
  });

  test('the constructor refuses a secret key of another length', () => {
    expect(() => new SlhDsaSigner(new Uint8Array(63), options)).toThrow(
      'SLH-DSA: secret key must be 64 bytes, got 63'
    );
  });

  test('getPubKey and getPackedPublicKey give the public key of the secret key', async () => {
    expect(await signer.getPubKey()).toBe(testData.publicKeyA);
    expect(signer.getPackedPublicKey()).toEqual(testData.packedPublicKeyA);
  });

  test('signTransaction signs the hash of the INVOKE, and returns 491 felts', async () => {
    const calls: Call[] = [{ contractAddress: '0x123', entrypoint: 'transfer', calldata: ['1'] }];
    const details: InvocationsSignerDetails = {
      ...v3Fields,
      walletAddress: accountAddress,
      cairoVersion: '1',
      nonce: 1,
    };
    const signature = await signer.signTransaction(calls, details);
    const expectedHash = hash.calculateInvokeTransactionHash({
      ...details,
      senderAddress: accountAddress,
      compiledCalldata: transaction.getExecuteCalldata(calls, '1'),
      nonceDataAvailabilityMode: stark.intDAM(details.nonceDataAvailabilityMode),
      feeDataAvailabilityMode: stark.intDAM(details.feeDataAvailabilityMode),
    });
    expect(lastMessage()).toEqual(messageOf(expectedHash));
    expect(signature).toEqual(testData.signatureA);
  });

  test('signDeployAccountTransaction signs the hash of the DEPLOY_ACCOUNT', async () => {
    const constructorCalldata = CallData.compile({ public_key: signer.getPackedPublicKey() });
    const details: DeployAccountSignerDetails = {
      ...v3Fields,
      classHash: '0x7447ab103ca93652ba42729ff22f60f68784a7b57ac4383b71be5a159b3bd9',
      constructorCalldata,
      addressSalt: '0x5',
      contractAddress: accountAddress,
      nonce: 0,
    };
    await signer.signDeployAccountTransaction(details);
    const expectedHash = hash.calculateDeployAccountTransactionHash({
      ...details,
      salt: details.addressSalt,
      compiledConstructorCalldata: constructorCalldata,
      nonceDataAvailabilityMode: stark.intDAM(details.nonceDataAvailabilityMode),
      feeDataAvailabilityMode: stark.intDAM(details.feeDataAvailabilityMode),
    });
    expect(lastMessage()).toEqual(messageOf(expectedHash));
  });

  test('signDeclareTransaction signs the hash of the DECLARE', async () => {
    const details: DeclareSignerDetails = {
      ...v3Fields,
      senderAddress: accountAddress,
      classHash: '0x7447ab103ca93652ba42729ff22f60f68784a7b57ac4383b71be5a159b3bd9',
      compiledClassHash: '0x55bc1b837bfabfabb1907aed7ccd2688ecb1eda89ec6cf10fd6999799468359',
      nonce: 2,
    };
    await signer.signDeclareTransaction(details);
    const expectedHash = hash.calculateDeclareTransactionHash({
      ...details,
      nonceDataAvailabilityMode: stark.intDAM(details.nonceDataAvailabilityMode),
      feeDataAvailabilityMode: stark.intDAM(details.feeDataAvailabilityMode),
    });
    expect(lastMessage()).toEqual(messageOf(expectedHash));
  });

  test('signMessage signs the SNIP-12 hash of the message', async () => {
    await signer.signMessage(giftTypedData, accountAddress);
    expect(lastMessage()).toEqual(
      messageOf(typedData.getMessageHash(giftTypedData, accountAddress))
    );
  });

  test('signOwnershipAcceptance signs the acceptance hash, with the current key', async () => {
    const signature = await signer.signOwnershipAcceptance(
      accountAddress,
      testData.packedPublicKeyB
    );
    expect(lastMessage()).toEqual(
      messageOf(ownershipAcceptanceHash(accountAddress, testData.packedPublicKeyB))
    );
    expect(signature).toHaveLength(491);
  });

  test('a transaction that is not V3 is refused', async () => {
    const details = { ...v3Fields, version: '0x1', walletAddress: accountAddress, nonce: 1 };
    await expect(
      signer.signTransaction([], details as unknown as InvocationsSignerDetails)
    ).rejects.toThrow('SLH-DSA: only V3 transactions are supported');
  });
});
