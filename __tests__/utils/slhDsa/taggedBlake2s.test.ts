import { encode } from '../../../src';
import { SlhDsaSigner } from '../../../src/slh-dsa';
import { bytesToFelts, feltsToBytes, hashToBytes } from '../../../src/slh-dsa/encoding';
import { taggedBlake2sContext } from '../../../src/slh-dsa/taggedBlake2s';
import { PARAMS } from '../../../src/thirdParty/noble-post-quantum/slh-dsa';
import testData from '../../../__mocks__/slhDsa/blake2sTaggedTestData.json';

// The expected values come from a reference signer written in Rust, independent of starknet.js.
const { hashCases } = testData;

/** The context of the messages signed for the account: 'STARKNET/ACCOUNT-SIGNATURE/v0', 29 bytes. */
const ACCOUNT_CONTEXT = new TextEncoder().encode('STARKNET/ACCOUNT-SIGNATURE/v0');

/** The 16 bytes held by one felt (little-endian). */
const toNode = (felt: string): Uint8Array => feltsToBytes([BigInt(felt)], 'node');

/** Several felts of 16 bytes, one after the other. */
const toNodes = (felts: string[]): Uint8Array => feltsToBytes(felts.map(BigInt), 'nodes');

/** The value of the felt that holds 16 bytes. */
const toFeltValue = (bytes: Uint8Array): bigint => BigInt(bytesToFelts(bytes)[0]);

/** The message that FIPS 205 signs for a hash: 0x00 (pure signature), 29, the context, the hash. */
const accountMessage = (msgHash: string): Uint8Array =>
  new Uint8Array([0, 29, ...ACCOUNT_CONTEXT, ...hashToBytes(BigInt(msgHash))]);

/** The 32-byte address of FIPS 205 of the hash cases: 8 big-endian words. */
function caseAddress(): Uint8Array {
  const { layer, tree, type, keyPair, chainOrHeight, hashOrIndex } = hashCases.address;
  const address = new Uint8Array(32);
  const view = new DataView(address.buffer);
  view.setUint32(0, layer);
  view.setBigUint64(8, BigInt(tree)); // the tree takes bytes 4 to 15; bytes 4 to 7 stay 0
  view.setUint32(16, type);
  view.setUint32(20, keyPair);
  view.setUint32(24, chainOrHeight);
  view.setUint32(28, hashOrIndex);
  return address;
}

// Each hash function returns a view that the next call overwrites: each test reads it at once.
const context = taggedBlake2sContext(PARAMS['128s'])(toNode(hashCases.publicSeed));

describe('the hash functions of accountType blake2s-tagged give the values of the reference signer', () => {
  test('F hashes one value', () => {
    const result = context.thash1(toNode(hashCases.f.value), caseAddress());
    expect(toFeltValue(result)).toBe(BigInt(hashCases.f.result));
  });

  test('H hashes two values', () => {
    const values = toNodes([hashCases.h.left, hashCases.h.right]);
    const result = context.thashN(2, values, caseAddress());
    expect(toFeltValue(result)).toBe(BigInt(hashCases.h.result));
  });

  test('T hashes the 35 chain ends of a WOTS+ key', () => {
    const result = context.thashN(35, toNodes(hashCases.t35.values), caseAddress());
    expect(toFeltValue(result)).toBe(BigInt(hashCases.t35.result));
  });

  test('T hashes the 14 roots of FORS', () => {
    const result = context.thashN(14, toNodes(hashCases.t14.values), caseAddress());
    expect(toFeltValue(result)).toBe(BigInt(hashCases.t14.result));
  });

  test('H_msg hashes the randomizer, the public key and the message with its context', () => {
    const { msgHash, randomizer, publicSeed, publicRoot, digest } = hashCases.hMsg;
    const publicKey = toNodes([publicSeed, publicRoot]);
    const result = context.Hmsg(toNode(randomizer), publicKey, accountMessage(msgHash), 30);
    expect(encode.addHexPrefix(encode.buf2hex(result))).toBe(digest);
  });

  test('PRF_msg gives the randomizer R: the first felt of a deterministic signature', () => {
    // seedA is SK.seed, SK.prf, PK.seed (16 bytes each). Deterministic signing uses PK.seed as the
    // random value.
    const seed = encode.hexStringToUint8Array(testData.seedA);
    const secretPrf = seed.subarray(16, 32);
    const publicSeed = seed.subarray(32, 48);
    const result = context.PRFmsg(secretPrf, publicSeed, accountMessage(testData.msgHash));
    expect(toFeltValue(result)).toBe(BigInt(testData.signatureA[0]));
  });

  test('refuses other parameters than those of 128s', () => {
    expect(() => taggedBlake2sContext(PARAMS['128f'])).toThrow(
      'SLH-DSA: the tagged BLAKE2s scheme is defined for the 128s parameters only'
    );
  });
});

describe('SlhDsaSigner with accountType blake2s-tagged signs like the reference signer', () => {
  // One real signature: about 15 s inside Jest. Signing is deterministic, so the result is known.
  test('signOwnershipAcceptance of key B gives the reference acceptance, felt for felt', async () => {
    const signer = new SlhDsaSigner(testData.secretKeyB, { accountType: 'blake2s-tagged' });
    const result = await signer.signOwnershipAcceptance(
      testData.accountAddress,
      testData.packedPublicKeyA
    );
    expect(result.map(BigInt)).toEqual(testData.acceptanceB.map(BigInt));
  }, 120_000);
});
