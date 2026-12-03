import { num } from '../../src';
import {
  addPercent,
  assertInRange,
  bigNumberishArrayToDecimalStringArray,
  bigNumberishArrayToHexadecimalStringArray,
  getDecimalString,
  getHexString,
  getHexStringArray,
  hexToBytes,
  hexToDecimalString,
  isEmptyHex,
  isHex,
  isStringWholeNumber,
  toBigInt,
  toCairoBool,
  toHex,
  tryToBigInt,
} from '../../src/utils/num';

describe('isHex', () => {
  test('should return true for valid hex strings', () => {
    expect(isHex('0xab')).toBe(true);
    expect(isHex('0xAB')).toBe(true);
    expect(isHex('0x0')).toBe(true);
    expect(isHex('0x12345')).toBe(true);
    // hexadecimal in form, though it holds no digit : see isEmptyHex
    expect(isHex('0x')).toBe(true);
  });

  test('should return false for non-hex strings', () => {
    expect(isHex('0xG')).toBe(false);
    expect(isHex('ab')).toBe(false);
    expect(isHex('123')).toBe(false);
    expect(isHex('')).toBe(false);
  });
});

describe('isEmptyHex', () => {
  test("should recognise '0x' in either case", () => {
    expect(isEmptyHex('0x')).toBe(true);
    expect(isEmptyHex('0X')).toBe(true);
  });

  test('should refuse anything holding a digit, or not hexadecimal at all', () => {
    expect(isEmptyHex('0x0')).toBe(false);
    expect(isEmptyHex('')).toBe(false);
    expect(isEmptyHex('0')).toBe(false);
    expect(isEmptyHex(0)).toBe(false);
  });
});

describe('toBigInt', () => {
  test('should properly convert to big int', () => {
    expect(toBigInt(0)).toBe(0n);
    expect(toBigInt(123)).toBe(123n);
    expect(toBigInt(-123)).toBe(-123n);
    expect(toBigInt('1')).toBe(1n);
  });

  test('should throw for invalid arg', () => {
    expect(() => toBigInt('test')).toThrow();
    expect(() => toBigInt('0x')).toThrow("Invalid input: '0x' holds no hexadecimal digit");
  });
});

describe('tryToBigInt', () => {
  test('should convert a value, zero included', () => {
    expect(tryToBigInt(0)).toBe(0n);
    expect(tryToBigInt(0n)).toBe(0n);
    expect(tryToBigInt('0')).toBe(0n);
    expect(tryToBigInt('0x0')).toBe(0n);
    expect(tryToBigInt(5)).toBe(5n);
  });

  test('should return undefined for undefined', () => {
    expect(tryToBigInt(undefined)).toBeUndefined();
  });
});

describe('toHex', () => {
  test('should properly convert to hex-string', () => {
    expect(toHex(100)).toBe('0x64');
    expect(toHex('200')).toBe('0xc8');
    expect(toHex('0x00023AB')).toBe('0x23ab');
  });

  test("should throw for '0x', which holds no digit", () => {
    expect(() => toHex('0x')).toThrow("Invalid input: '0x' holds no hexadecimal digit");
  });

  test('should throw for a negative value, rather than return 0x-5', () => {
    const message = 'Invalid input: -5 is negative, a hex-string cannot hold a sign';
    expect(() => toHex(-5)).toThrow(message);
    expect(() => toHex(-5n)).toThrow(message);
    expect(() => toHex('-5')).toThrow(message);
    expect(toHex(-0)).toBe('0x0');
  });
});

describe('cleanHex', () => {
  test('should properly clean up the hex string', () => {
    expect(num.cleanHex('0x00023AB')).toBe('0x23ab');
    expect(num.cleanHex('0x23Ab')).toBe('0x23ab');
    expect(num.cleanHex('0x000')).toBe('0x0');
    expect(num.cleanHex('0X0')).toBe('0x0');
  });
});

describe('hexToDecimalString', () => {
  test('should properly convert to decimal string', () => {
    expect(hexToDecimalString('64')).toBe('100');
    expect(hexToDecimalString('c8')).toBe('200');
  });
});

describe('assertInRange', () => {
  test('should not throw when assertion is true', () => {
    expect(() => assertInRange(10, 5, 20, 'value')).not.toThrow();
  });

  test('should throw when assertion is false, naming the range', () => {
    expect(() => assertInRange(30, 5, 20, 'amount')).toThrow(
      'Value is out of amount range [5, 20]'
    );
    expect(() => assertInRange(30, 5, 20)).toThrow('Value is out of range [5, 20]');
  });

  test('should include both bounds', () => {
    expect(() => assertInRange(5, 5, 20)).not.toThrow();
    expect(() => assertInRange(20, 5, 20)).not.toThrow();
  });
});

describe('bigNumberishArrayToDecimalStringArray', () => {
  test('should properly convert array elements to decimal strings', () => {
    expect(bigNumberishArrayToDecimalStringArray([100, BigInt(200)])).toStrictEqual(['100', '200']);
  });
});

describe('bigNumberishArrayToHexadecimalStringArray', () => {
  test('should properly convert array elements to hex-strings', () => {
    expect(bigNumberishArrayToHexadecimalStringArray([100, BigInt(200)])).toStrictEqual([
      '0x64',
      '0xc8',
    ]);
  });
});

describe('isStringWholeNumber', () => {
  test('should return correct values', () => {
    expect(isStringWholeNumber('100')).toBe(true);
    expect(isStringWholeNumber('03')).toBe(true);
    expect(isStringWholeNumber('10.0')).toBe(false);
    expect(isStringWholeNumber('test')).toBe(false);
  });
});

describe('getDecimalString', () => {
  test('should properly convert hex-string to decimal string', () => {
    expect(getDecimalString('0x1a')).toBe('26');
  });

  test('should throw when arg is non-valid', () => {
    expect(() => getDecimalString('test')).toThrow();
  });
});

describe('getHexString', () => {
  test('should properly convert to hex-string', () => {
    expect(getHexString('123')).toBe('0x7b');
  });

  test('should throw when arg is non-valid', () => {
    expect(() => getHexString('test')).toThrow();
  });

  test('should turn a 0X prefix into 0x', () => {
    // Pathfinder refuses '0X1234' with "invalid hex digit: 88". 88 is the character code of X.
    expect(getHexString('0X1234')).toBe('0x1234');
  });

  test('should remove the leading zeros', () => {
    expect(getHexString('0x0001')).toBe('0x1');
  });

  test("should throw for '0x', which has no digit", () => {
    expect(() => getHexString('0x')).toThrow("Invalid input: '0x' holds no hexadecimal digit");
  });
});

describe('getHexStringArray', () => {
  test('should properly convert array elements to hex-strings', () => {
    expect(getHexStringArray(['100', '200', '0xaa'])).toStrictEqual(['0x64', '0xc8', '0xaa']);
  });

  test('should normalize the hex-string elements', () => {
    expect(getHexStringArray(['0XAA', '0x00aa'])).toStrictEqual(['0xaa', '0xaa']);
  });
});

describe('toCairoBool', () => {
  test('should properly convert boolean to cairo bool string', () => {
    expect(toCairoBool(false)).toBe('0');
    expect(toCairoBool(true)).toBe('1');
  });
});

describe('hexToBytes', () => {
  test('should properly convert to an array of bytes', () => {
    expect(hexToBytes('0x64')).toStrictEqual(Uint8Array.from([0x64]));
  });

  test('should throw when arg is non-valid', () => {
    expect(() => hexToBytes('test')).toThrow('test needs to be a hex-string');
  });
});

describe('addPercent', () => {
  test('should calculate result and return correct value', () => {
    expect(addPercent(100, 50)).toBe(150n);
    expect(addPercent(100, 0)).toBe(100n);
    expect(addPercent(100, 100)).toBe(200n);
    expect(addPercent(100, 200)).toBe(300n);
    expect(addPercent(100, -50)).toBe(50n);
    expect(addPercent(200, 50)).toBe(300n);
    expect(addPercent(200, -50)).toBe(100n);
    expect(addPercent(200, -100)).toBe(0n);
    expect(addPercent(200, -150)).toBe(-100n);
  });
});

describe('stringToSha256ToArrayBuff4', () => {
  test('should correctly hash&encode an utf8 string', () => {
    const buff = num.stringToSha256ToArrayBuff4('LedgerW');
    expect(buff).toEqual(new Uint8Array([43, 206, 231, 219]));
  });

  test('should keep 4 bytes when the leading byte is zero', () => {
    const buff = num.stringToSha256ToArrayBuff4('App135');
    expect(buff).toEqual(new Uint8Array([0, 40, 206, 181]));
  });
});

describe('isBigNumberish', () => {
  test('determine if value is a BigNumberish', () => {
    expect(num.isBigNumberish(234)).toBe(true);
    expect(num.isBigNumberish(234n)).toBe(true);
    expect(num.isBigNumberish('234')).toBe(true);
    expect(num.isBigNumberish('0xea')).toBe(true);
    expect(num.isBigNumberish('ea')).toBe(false);
    expect(num.isBigNumberish('zero')).toBe(false);
  });

  test('should accept a number or a bigint whatever its sign', () => {
    expect(num.isBigNumberish(-1)).toBe(true);
    expect(num.isBigNumberish(-1n)).toBe(true);
  });

  test('should accept a number whatever its decimal part', () => {
    // the Cairo type receiving the value is what refuses it
    expect(num.isBigNumberish(1.5)).toBe(true);
  });

  test("should refuse a signed or a decimal string, which is text, and '0x'", () => {
    expect(num.isBigNumberish('-1')).toBe(false);
    expect(num.isBigNumberish('-0x1')).toBe(false);
    expect(num.isBigNumberish('1.5')).toBe(false);
    // hexadecimal in form, but no digit
    expect(num.isBigNumberish('0x')).toBe(false);
  });

  test('should refuse a boolean', () => {
    expect(num.isBigNumberish(true)).toBe(false);
  });
});

describe('toStorageKey, toHex64', () => {
  test('should convert to 0x + 64 hex unrestricted', () => {
    expect(() => num.toStorageKey('monorepo')).toThrow();

    const key1 = num.toStorageKey('0x123');
    expect(key1).toEqual('0x0000000000000000000000000000000000000000000000000000000000000123');
    expect(key1.length).toEqual(66);

    const key11 = num.toStorageKey(
      '0x000000000000000000000000000000000000000000000000000000000000000000000000000000000123'
    );
    expect(key11).toEqual('0x0000000000000000000000000000000000000000000000000000000000000123');
    expect(key11.length).toEqual(66);

    const key2 = num.toStorageKey(123);
    expect(key2).toEqual('0x000000000000000000000000000000000000000000000000000000000000007b');
    expect(key2.length).toEqual(66);

    const key3 = num.toStorageKey(123n);
    expect(key3).toEqual('0x000000000000000000000000000000000000000000000000000000000000007b');
    expect(key3.length).toEqual(66);

    expect(() => num.toStorageKey(-1)).toThrow('is negative');
  });

  test('should convert to 0x + 64 hex restricted', () => {
    expect(() => num.toHex64('monorepo')).toThrow();

    const key1 = num.toHex64('0x123');
    expect(key1).toEqual('0x0000000000000000000000000000000000000000000000000000000000000123');
    expect(key1.length).toEqual(66);

    const key11 = num.toHex64(
      '0x000000000000000000000000000000000000000000000000000000000000000000000000000000000123'
    );
    expect(key11).toEqual('0x0000000000000000000000000000000000000000000000000000000000000123');
    expect(key11.length).toEqual(66);

    expect(() =>
      num.toHex64(
        '0x123000000000000000000000000000000000000000000000000000000000000000000000000000000123'
      )
    ).toThrow(TypeError);

    const key2 = num.toHex64(123);
    expect(key2).toEqual('0x000000000000000000000000000000000000000000000000000000000000007b');
    expect(key2.length).toEqual(66);

    const key3 = num.toHex64(123n);
    expect(key3).toEqual('0x000000000000000000000000000000000000000000000000000000000000007b');
    expect(key3.length).toEqual(66);

    const key4 = num.toHex64('0x82bdafb0c4a2b03cd0f16ddcc3339da37f2cbb1aecb2a419764e35b7c3a8ec29');
    expect(key4).toEqual('0x82bdafb0c4a2b03cd0f16ddcc3339da37f2cbb1aecb2a419764e35b7c3a8ec29');
    expect(key4.length).toEqual(66);

    // '-5' padded to 64 characters has the expected length, but is not hex
    expect(() => num.toHex64(-5)).toThrow('is negative');
  });
});
