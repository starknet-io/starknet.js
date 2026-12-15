import { CallData } from '../../../src';
import extractTupleMemberTypes from '../../../src/utils/calldata/tuple';

describe('extractTupleMemberTypes', () => {
  // Cairo 0 specific: when Cairo 0 support is dropped, remove this test.
  test('should return tuple member types for Cairo0', () => {
    const tuple = '(u8, u8)';
    const result = extractTupleMemberTypes(tuple);
    expect(result).toEqual(['u8', 'u8']);
  });

  test('should return tuple member types for Cairo1', () => {
    const tuple = '(core::result::Result::<u8, u8>, u8)';
    const result = extractTupleMemberTypes(tuple);
    expect(result).toEqual(['core::result::Result::<u8, u8>', 'u8']);
  });
  test('should not split a Cairo1 member at a comma nested in a Span or a fixed array', () => {
    expect(
      extractTupleMemberTypes(
        '(core::array::Span::<(core::felt252, core::integer::u8)>, core::bool)'
      )
    ).toEqual(['core::array::Span::<(core::felt252, core::integer::u8)>', 'core::bool']);
    expect(
      extractTupleMemberTypes(
        '(core::bool, core::array::Span::<(core::felt252, core::integer::u8)>)'
      )
    ).toEqual(['core::bool', 'core::array::Span::<(core::felt252, core::integer::u8)>']);
    expect(
      extractTupleMemberTypes('([(core::felt252, core::integer::u8); 2], core::bool)')
    ).toEqual(['[(core::felt252, core::integer::u8); 2]', 'core::bool']);
  });

  test('should compile and parse a tuple holding a Span of tuples', () => {
    const tupleType = '(core::array::Span::<(core::felt252, core::integer::u8)>, core::bool)';
    const abi = [
      {
        type: 'interface',
        name: 'I',
        items: [
          {
            type: 'function',
            name: 'f',
            inputs: [{ name: 'x', type: tupleType }],
            outputs: [{ type: tupleType }],
            state_mutability: 'view',
          },
        ],
      },
    ];
    const callData = new CallData(abi);
    const encoded = callData.compile('f', {
      x: {
        0: [
          { 0: 1, 1: 2 },
          { 0: 3, 1: 4 },
        ],
        1: true,
      },
    });
    expect(encoded).toEqual(['2', '1', '2', '3', '4', '1']);
    expect(callData.parse('f', encoded)).toEqual({
      0: [
        { 0: 1n, 1: 2n },
        { 0: 3n, 1: 4n },
      ],
      1: true,
    });
  });

  test('should not split a Cairo1 member at the comma of a generic struct', () => {
    expect(
      extractTupleMemberTypes('(test::Pair::<core::felt252, core::integer::u8>, core::bool)')
    ).toEqual(['test::Pair::<core::felt252, core::integer::u8>', 'core::bool']);
  });

  test('should not split a u96 at the comma of its bounds', () => {
    // a compiled abi writes a u96 as the BoundedInt of its bounds
    expect(
      extractTupleMemberTypes(
        '(core::internal::bounded_int::BoundedInt::<0, 79228162514264337593543950335>, core::bool)'
      )
    ).toEqual([
      'core::internal::bounded_int::BoundedInt::<0, 79228162514264337593543950335>',
      'core::bool',
    ]);
  });
});
