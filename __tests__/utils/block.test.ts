import { Block } from '../../src/utils/provider';

describe('new Block()', () => {
  test('decimal number 0 BlockIdentifier', () => {
    const block = new Block(0);
    expect(block.identifier).toMatchObject({ block_number: 0 });
    expect(block.hash).toBe(null);
    expect(block.number).toBe(0);
    expect(block.tag).toBe(null);
  });

  test('decimal number 631581 BlockIdentifier', () => {
    const block1 = new Block(631581);
    expect(block1.identifier).toMatchObject({ block_number: 631581 });
    expect(block1.hash).toBe(null);
    expect(block1.number).toBe(631581);
    expect(block1.tag).toBe(null);
  });

  test('non-decimal number -1 BlockIdentifier', () => {
    expect(() => {
      const block = new Block(-1);
      return block;
    }).toThrow('Value is out of block number range [0, 9007199254740991]');
  });

  test('decimal string `0` BlockIdentifier', () => {
    const block = new Block('0');
    expect(block.identifier).toMatchObject({ block_number: 0 });
    expect(block.hash).toBe(null);
    expect(block.number).toBe(0);
    expect(block.tag).toBe(null);
  });

  test('decimal string `631581` BlockIdentifier', () => {
    const block1 = new Block('631581');
    expect(block1.identifier).toMatchObject({ block_number: 631581 });
    expect(block1.hash).toBe(null);
    expect(block1.number).toBe(631581);
    expect(block1.tag).toBe(null);
  });

  test('non-decimal string `-1` BlockIdentifier', () => {
    expect(() => {
      const block = new Block('-1');
      return block;
    }).toThrow("Block identifier unmanaged: '-1'");
  });

  test('(Irregular support) hex string `0x0` BlockIdentifier.', () => {
    const block = new Block('0x0');
    expect(block.identifier).toMatchObject({ block_hash: '0x0' });
    expect(block.hash).toBe('0x0');
    expect(block.number).toBe(null);
    expect(block.tag).toBe(null);
  });

  test('hex string `0x2a70fb03fe363a2d6be843343a1d81ce6abeda1e9bd5cc6ad8fa9f45e30fdeb` BlockIdentifier', () => {
    const block = new Block('0x2a70fb03fe363a2d6be843343a1d81ce6abeda1e9bd5cc6ad8fa9f45e30fdeb');
    expect(block.identifier).toMatchObject({
      block_hash: '0x2a70fb03fe363a2d6be843343a1d81ce6abeda1e9bd5cc6ad8fa9f45e30fdeb',
    });
    expect(block.hash).toBe('0x2a70fb03fe363a2d6be843343a1d81ce6abeda1e9bd5cc6ad8fa9f45e30fdeb');
    expect(block.number).toBe(null);
    expect(block.tag).toBe(null);
  });

  test('BigInt 1100871802642964430494835386862140987097292376415056243504467124241116103854n BlockIdentifier', () => {
    const block = new Block(
      1100871802642964430494835386862140987097292376415056243504467124241116103854n
    );
    expect(block.identifier).toMatchObject({
      block_hash: '0x26f12449d649a5339d4891b312a381f23ebc1106792d169b42e6646e87304ae',
    });
    expect(block.hash).toBe('0x26f12449d649a5339d4891b312a381f23ebc1106792d169b42e6646e87304ae');
    expect(block.number).toBe(null);
    expect(block.tag).toBe(null);
  });

  test('String BigInt `1100871802642964430494835386862140987097292376415056243504467124241116103854n` BlockIdentifier', () => {
    expect(() => {
      const block = new Block(
        '1100871802642964430494835386862140987097292376415056243504467124241116103854n'
      );
      return block;
    }).toThrow(
      "Block identifier unmanaged: '1100871802642964430494835386862140987097292376415056243504467124241116103854n'"
    );
  });

  test('tag `pre_confirmed` BlockIdentifier', () => {
    const block1 = new Block('pre_confirmed');
    expect(block1.identifier).toBe('pre_confirmed');
    expect(block1.hash).toBe(null);
    expect(block1.number).toBe(null);
    expect(block1.tag).toBe('pre_confirmed');
  });

  test('tag `latest` BlockIdentifier', () => {
    const block1 = new Block('latest');
    expect(block1.identifier).toBe('latest');
    expect(block1.hash).toBe(null);
    expect(block1.number).toBe(null);
    expect(block1.tag).toBe('latest');
  });

  test('False string `supernova` BlockIdentifier', () => {
    expect(() => {
      const block = new Block('supernova');
      return block;
    }).toThrow("Block identifier unmanaged: 'supernova'");
  });

  test('null BlockIdentifier', () => {
    const block1 = new Block(null);
    expect(block1.identifier).toBe('latest');
    expect(block1.hash).toBe(null);
    expect(block1.number).toBe(null);
    expect(block1.tag).toBe('latest');
  });

  test('undefined BlockIdentifier', () => {
    // @ts-expect-error undefined is not a BlockIdentifier, but JavaScript code can give it
    const block1 = new Block(undefined);
    expect(block1.identifier).toBe('latest');
  });
});

describe('Block identifiers that are not a block', () => {
  test('an empty string is refused', () => {
    expect(() => new Block('')).toThrow("Block identifier unmanaged: ''");
  });

  test("'0x' is refused, because it has no hexadecimal digit", () => {
    expect(() => new Block('0x')).toThrow("Invalid input: '0x' holds no hexadecimal digit");
  });

  test('1.5 is refused, because a block number is an integer', () => {
    expect(() => new Block(1.5)).toThrow('Block number (1.5) must be an integer');
  });

  test('NaN is refused', () => {
    expect(() => new Block(NaN)).toThrow('Block number (NaN) must be an integer');
  });

  test('Infinity is refused', () => {
    expect(() => new Block(Infinity)).toThrow('Block number (Infinity) must be an integer');
  });

  test('Number.MAX_SAFE_INTEGER is the largest block number', () => {
    expect(new Block(Number.MAX_SAFE_INTEGER).identifier).toEqual({
      block_number: 9007199254740991,
    });
  });

  test("'9007199254740993' is refused, because JavaScript cannot hold this number exactly", () => {
    expect(() => new Block('9007199254740993')).toThrow(
      'Value is out of block number range [0, 9007199254740991]'
    );
  });

  test('an object is refused, instead of being read as latest', () => {
    // @ts-expect-error an object is not a BlockIdentifier
    expect(() => new Block({ block_number: 5 })).toThrow(
      'Block identifier unmanaged: [object Object]'
    );
  });
});

describe('block hashes', () => {
  test('a hash is written with a lowercase 0x and without leading zeros', () => {
    // A node can refuse the 0X prefix: Pathfinder does. The RPC specification asks for a
    // lowercase 0x, without leading zeros.
    const block = new Block('0X013B390A0B2C48F907CDA28C73A12AA31B96D51BC1BE004BA5F71174D8D70E4F');
    expect(block.identifier).toEqual({
      block_hash: '0x13b390a0b2c48f907cda28c73a12aa31b96d51bc1be004ba5f71174d8d70e4f',
    });
  });

  test('a hash larger than the largest felt is refused', () => {
    // 0x800000000000011000000000000000000000000000000000000000000000001 is P, the first value
    // that is not a felt.
    expect(
      () => new Block('0x800000000000011000000000000000000000000000000000000000000000001')
    ).toThrow(
      'Value 3618502788666131213697322783095070105623107215331596699973092056135872020481 is out of felt252 range [0, 3618502788666131213697322783095070105623107215331596699973092056135872020481)'
    );
  });

  test('a negative bigint is refused', () => {
    expect(() => new Block(-1n)).toThrow('Cannot convert negative bigint -1 to Uint8Array');
  });
});

describe('a Block cannot be changed after its creation', () => {
  test('identifier has no setter', () => {
    const block = new Block(5);
    // JavaScript itself throws a TypeError, because identifier has only a getter.
    expect(() => {
      // @ts-expect-error identifier is read-only
      block.identifier = 7;
    }).toThrow(TypeError);
    expect(block.identifier).toEqual({ block_number: 5 });
  });

  test('hash, number and tag cannot be changed', () => {
    const block = new Block(5);
    // JavaScript itself throws a TypeError, because the Block is frozen.
    expect(() => {
      // @ts-expect-error hash is read-only
      block.hash = '0xabc';
    }).toThrow(TypeError);
    expect(() => {
      // @ts-expect-error number is read-only
      block.number = 7;
    }).toThrow(TypeError);
    expect(() => {
      // @ts-expect-error tag is read-only
      block.tag = 'latest';
    }).toThrow(TypeError);
    expect(block.identifier).toEqual({ block_number: 5 });
  });
});
