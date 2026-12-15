import { slhDsa } from '../../../src/slh-dsa';
import testData from '../../../__mocks__/slhDsa/blake2sTestData.json';
import taggedData from '../../../__mocks__/slhDsa/blake2sTaggedTestData.json';

const options = { accountType: 'blake2s' } as const;
const taggedOptions = { accountType: 'blake2s-tagged' } as const;
const { msgHash, signatureA, packedPublicKeyA } = testData;

describe('slhDsa.verify: a valid signature', () => {
  test('is valid with the 2 felts of the public key', () => {
    expect(slhDsa.verify(signatureA, msgHash, packedPublicKeyA, options)).toBe(true);
  });

  test('is valid with the public key as a hex string', () => {
    expect(slhDsa.verify(signatureA, msgHash, testData.publicKeyA, options)).toBe(true);
  });
});

describe('slhDsa.verify: what the account refuses gives false', () => {
  test('another hash', () => {
    expect(slhDsa.verify(signatureA, BigInt(msgHash) + 1n, packedPublicKeyA, options)).toBe(false);
  });

  test('another key', () => {
    expect(slhDsa.verify(signatureA, msgHash, testData.packedPublicKeyB, options)).toBe(false);
  });

  test('a changed felt', () => {
    const changed = [...signatureA];
    changed[100] = `0x${(BigInt(changed[100]) + 1n).toString(16)}`;
    expect(slhDsa.verify(changed, msgHash, packedPublicKeyA, options)).toBe(false);
  });

  test('a signature of 490 felts', () => {
    expect(slhDsa.verify(signatureA.slice(1), msgHash, packedPublicKeyA, options)).toBe(false);
  });

  test('a felt not below 2^128', () => {
    const tooBig = [...signatureA];
    tooBig[0] = `0x${(2n ** 128n).toString(16)}`;
    expect(slhDsa.verify(tooBig, msgHash, packedPublicKeyA, options)).toBe(false);
  });
});

describe('slhDsa.verify: a mistake of the caller throws', () => {
  test('a public key of 3 felts', () => {
    expect(() => slhDsa.verify(signatureA, msgHash, ['0x1', '0x2', '0x3'], options)).toThrow(
      'SLH-DSA: packed public key must have 2 felts'
    );
  });

  test('missing options', () => {
    // @ts-expect-error the options are required
    expect(() => slhDsa.verify(signatureA, msgHash, packedPublicKeyA)).toThrow(
      'SLH-DSA: options with an accountType are required'
    );
  });
});

describe('slhDsa.verify, accountType blake2s-tagged: signatures of the reference signer', () => {
  test('accepts the signature of key A', () => {
    expect(
      slhDsa.verify(
        taggedData.signatureA,
        taggedData.msgHash,
        taggedData.packedPublicKeyA,
        taggedOptions
      )
    ).toBe(true);
  });

  test('accepts the acceptance signed by key B', () => {
    expect(
      slhDsa.verify(
        taggedData.acceptanceB,
        taggedData.acceptHashAToB,
        taggedData.packedPublicKeyB,
        taggedOptions
      )
    ).toBe(true);
  });

  test('refuses the signature of key A for another hash', () => {
    const otherHash = BigInt(taggedData.msgHash) + 1n;
    expect(
      slhDsa.verify(taggedData.signatureA, otherHash, taggedData.packedPublicKeyA, taggedOptions)
    ).toBe(false);
  });

  test('refuses a signature of the same hash made with another context', () => {
    expect(
      slhDsa.verify(
        taggedData.signatureOtherContextA,
        taggedData.msgHash,
        taggedData.packedPublicKeyA,
        taggedOptions
      )
    ).toBe(false);
  });

  test('refuses a signature of accountType blake2s', () => {
    expect(slhDsa.verify(signatureA, msgHash, packedPublicKeyA, taggedOptions)).toBe(false);
  });

  test('accountType blake2s refuses a signature of accountType blake2s-tagged', () => {
    expect(
      slhDsa.verify(taggedData.signatureA, taggedData.msgHash, taggedData.packedPublicKeyA, options)
    ).toBe(false);
  });
});
