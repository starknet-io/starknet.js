import {
  bytesToFelts,
  feltsToBytes,
  hashToBytes,
  parseFelt,
  toBytes,
} from '../../../src/slh-dsa/encoding';

describe('slh-dsa encoding: one felt holds 16 bytes, little-endian', () => {
  test('the first byte is the least significant one', () => {
    const bytes = new Uint8Array(16);
    bytes[0] = 0x01;
    bytes[15] = 0x80;
    expect(bytesToFelts(bytes)).toEqual(['0x80000000000000000000000000000001']);
  });

  test('32 bytes give 2 felts, in order', () => {
    const bytes = new Uint8Array(32);
    bytes[0] = 0x0a;
    bytes[16] = 0x0b;
    expect(bytesToFelts(bytes)).toEqual(['0xa', '0xb']);
  });

  test('feltsToBytes is the inverse of bytesToFelts', () => {
    const bytes = Uint8Array.from({ length: 48 }, (_, i) => (i * 37 + 11) % 256);
    const felts = bytesToFelts(bytes).map((x) => BigInt(x));
    expect(feltsToBytes(felts, 'value')).toEqual(bytes);
  });

  test('feltsToBytes refuses a felt not below 2^128', () => {
    expect(() => feltsToBytes([1n, 2n ** 128n], 'signature')).toThrow(
      'SLH-DSA: signature[1] is not below 2^128'
    );
  });
});

describe('slh-dsa encoding: the hash is signed as 32 big-endian bytes', () => {
  test('the last byte is the least significant one', () => {
    const expected = new Uint8Array(32);
    expected[30] = 0x01;
    expected[31] = 0x02;
    expect(hashToBytes(0x0102n)).toEqual(expected);
  });
});

describe('slh-dsa encoding: keys and felts are read strictly', () => {
  test('toBytes accepts bytes and hex strings of the right length', () => {
    expect(toBytes(Uint8Array.from([1, 2]), 2, 'key')).toEqual(Uint8Array.from([1, 2]));
    expect(toBytes('0x0102', 2, 'key')).toEqual(Uint8Array.from([1, 2]));
  });

  test('toBytes refuses a wrong length', () => {
    expect(() => toBytes('0x0102', 3, 'key')).toThrow('SLH-DSA: key must have 6 hex digits, got 4');
  });

  test('parseFelt refuses a negative number', () => {
    expect(() => parseFelt(-1, 'message hash')).toThrow('SLH-DSA: message hash is not a felt252');
  });
});
