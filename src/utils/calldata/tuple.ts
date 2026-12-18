/* eslint-disable no-plusplus */
import { isCairo1Type, isTypeNamedTuple } from './cairo';

// Cairo 0 specific: when Cairo 0 support is dropped, remove parseNamedTuple, parseSubTuple and
// extractCairo0Tuple below. They split a Cairo 0 tuple type, whose members can carry a name.
function parseNamedTuple(namedTuple: string): any {
  const name = namedTuple.substring(0, namedTuple.indexOf(':'));
  const type = namedTuple.substring(name.length + ':'.length);
  return { name, type };
}

function parseSubTuple(s: string) {
  if (!s.includes('(')) return { subTuple: [], result: s };
  const subTuple: string[] = [];
  let result = '';
  let i = 0;
  while (i < s.length) {
    if (s[i] === '(') {
      let counter = 1;
      const lBracket = i;
      i++;
      while (counter) {
        if (s[i] === ')') counter--;
        if (s[i] === '(') counter++;
        i++;
      }
      subTuple.push(s.substring(lBracket, i));
      result += ' ';
      i--;
    } else {
      result += s[i];
    }
    i++;
  }

  return {
    subTuple,
    result,
  };
}

function extractCairo0Tuple(type: string) {
  const cleanType = type.replace(/\s/g, '').slice(1, -1); // remove first lvl () and spaces

  // Decompose subTuple
  const { subTuple, result } = parseSubTuple(cleanType);

  // Recompose subTuple
  let recomposed = result.split(',').map((it) => {
    return subTuple.length ? it.replace(' ', subTuple.shift() as string) : it;
  });

  // Parse named tuple
  if (isTypeNamedTuple(type)) {
    recomposed = recomposed.reduce((acc, it) => {
      return acc.concat(parseNamedTuple(it));
    }, []);
  }

  return recomposed;
}

function extractCairo1Tuple(type: string): string[] {
  // un-named tuples support
  const input = type.slice(1, -1); // remove first lvl ()
  const result: string[] = [];

  // A member ends at the first comma that is not nested in a tuple `()`, a generic `<>` or a
  // fixed array `[]` : `Span::<(felt252, u8)>` and `[(felt252, u8); 2]` hold commas of their own.
  let depth = 0;
  let currentIndex = 0;
  for (let i = 0; i < input.length; i++) {
    const char = input[i];
    if (char === '(' || char === '<' || char === '[') {
      depth++;
    } else if (char === ')' || char === '>' || char === ']') {
      depth--;
    } else if (char === ',' && depth === 0) {
      result.push(input.slice(currentIndex, i));
      currentIndex = i + 2; // +2 to skip ', '
      i++;
    }
  }
  if (currentIndex < input.length) {
    result.push(input.slice(currentIndex));
  }

  return result;
}

/**
 * Convert a tuple string definition into an object-like definition.
 * Supports both Cairo 0 and Cairo 1 tuple formats.
 *
 * @param type - The tuple string definition (e.g., "(u8, u8)" or "(x:u8, y:u8)").
 * @returns An array of strings or objects representing the tuple components.
 *
 * @example
 * // Cairo 0 Tuple
 * const cairo0Tuple = "(u8, u8)";
 * const result = extractTupleMemberTypes(cairo0Tuple);
 * // result: ["u8", "u8"]
 *
 * @example
 * // Named Cairo 0 Tuple
 * const namedCairo0Tuple = "(x:u8, y:u8)";
 * const namedResult = extractTupleMemberTypes(namedCairo0Tuple);
 * // namedResult: [{ name: "x", type: "u8" }, { name: "y", type: "u8" }]
 *
 * @example
 * // Cairo 1 Tuple
 * const cairo1Tuple = "(core::result::Result::<u8, u8>, u8)";
 * const cairo1Result = extractTupleMemberTypes(cairo1Tuple);
 * // cairo1Result: ["core::result::Result::<u8, u8>", "u8"]
 */
export default function extractTupleMemberTypes(type: string): (string | object)[] {
  // Cairo 0 specific: when Cairo 0 support is dropped, keep only the Cairo 1 branch.
  return isCairo1Type(type) ? extractCairo1Tuple(type) : extractCairo0Tuple(type);
}

// Cairo 0 specific: when Cairo 0 support is dropped, remove this function.
/**
 * Read the value of one member of a Cairo 0 named tuple.
 *
 * The value is read by the name of the member, as in a struct: the order of the keys does not
 * matter. An object made by `cairo.tuple()`, or a JS array, has the keys '0', '1'... instead of
 * the names: the value is then read by position.
 * @param {object} tuple the named tuple, as the user wrote it
 * @param {string} name the name of the member in the abi
 * @param {number} index the position of the member in the abi
 * @returns {unknown} the value of the member
 * @example
 * ```typescript
 * // abi type of the tuple: (recipient: felt, amount: felt)
 * const result = getNamedTupleMember({ amount: 5, recipient: '0x123' }, 'recipient', 0);
 * // result = '0x123'
 * const result2 = getNamedTupleMember(cairo.tuple('0x123', 5), 'recipient', 0);
 * // result2 = '0x123'
 * getNamedTupleMember({ to: '0x123', value: 5 }, 'recipient', 0);
 * // throws Error: Your object needs a property with key : recipient .
 * ```
 */
export function getNamedTupleMember(tuple: object, name: string, index: number): unknown {
  // `as` is for TypeScript only: the object maps each key to its value
  const members = tuple as Record<string, unknown>;
  const keys = Object.keys(members);
  if (keys.includes(name)) {
    return members[name];
  }
  if (keys.includes(String(index))) {
    return members[String(index)];
  }
  throw new Error(`Your object needs a property with key : ${name} .`);
}
