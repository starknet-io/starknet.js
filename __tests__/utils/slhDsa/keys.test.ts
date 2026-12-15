import { encode } from '../../../src';
import { slhDsa } from '../../../src/slh-dsa';
import testData from '../../../__mocks__/slhDsa/blake2sTestData.json';
import taggedData from '../../../__mocks__/slhDsa/blake2sTaggedTestData.json';

const options = { accountType: 'blake2s' } as const;
const taggedOptions = { accountType: 'blake2s-tagged' } as const;

describe('slhDsa keys', () => {
  test('getPublicKey computes the public key again from the seeds of the secret key', () => {
    const result = slhDsa.getPublicKey(testData.secretKeyA, options);
    expect(encode.addHexPrefix(encode.buf2hex(result))).toBe(testData.publicKeyA);
  });

  test('getPublicKey refuses a secret key whose stored public key was changed', () => {
    const corrupted = encode.hexStringToUint8Array(testData.secretKeyA);
    corrupted[63] = (corrupted[63] + 1) % 256; // the last byte of PK.root
    expect(() => slhDsa.getPublicKey(corrupted, options)).toThrow(
      "SLH-DSA: the secret key does not match accountType 'blake2s'"
    );
  });

  test('getPackedPublicKey gives the 2 felts that the account stores', () => {
    expect(slhDsa.getPackedPublicKey(testData.publicKeyA)).toEqual(testData.packedPublicKeyA);
  });

  test('getPackedPublicKey refuses a key of another length', () => {
    expect(() => slhDsa.getPackedPublicKey(new Uint8Array(31))).toThrow(
      'SLH-DSA: public key must be 32 bytes, got 31'
    );
  });
});

describe('slhDsa keys, accountType blake2s-tagged', () => {
  test('a 48-byte seed followed by PK.root (the last 16 bytes of the public key) is the secret key', () => {
    const publicRoot = taggedData.publicKeyA.slice(-32);
    const secretKey = `${taggedData.seedA}${publicRoot}`;
    const result = slhDsa.getPublicKey(secretKey, taggedOptions);
    expect(encode.addHexPrefix(encode.buf2hex(result))).toBe(taggedData.publicKeyA);
  });

  test('getPublicKey refuses a secret key of accountType blake2s: a key belongs to one type', () => {
    expect(() => slhDsa.getPublicKey(testData.secretKeyA, taggedOptions)).toThrow(
      "SLH-DSA: the secret key does not match accountType 'blake2s-tagged'"
    );
  });

  test('getPackedPublicKey gives the 2 felts that the account stores', () => {
    expect(slhDsa.getPackedPublicKey(taggedData.publicKeyA)).toEqual(taggedData.packedPublicKeyA);
  });
});
