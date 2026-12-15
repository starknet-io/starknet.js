import { parseSlhDsaOptions } from '../../../src/slh-dsa/accountType';

describe('parseSlhDsaOptions: the accountType option is required', () => {
  test('accepts blake2s', () => {
    expect(parseSlhDsaOptions({ accountType: 'blake2s' })).toBe('blake2s');
  });

  test('accepts blake2s-tagged', () => {
    expect(parseSlhDsaOptions({ accountType: 'blake2s-tagged' })).toBe('blake2s-tagged');
  });

  test('refuses missing options: there is no default', () => {
    expect(() => parseSlhDsaOptions(undefined)).toThrow(
      'SLH-DSA: options with an accountType are required'
    );
  });

  test('refuses options without accountType', () => {
    expect(() => parseSlhDsaOptions({})).toThrow('SLH-DSA: accountType is required');
  });

  test('refuses an unknown option, such as a misspelt accountType', () => {
    expect(() => parseSlhDsaOptions({ acountType: 'blake2s' })).toThrow(
      'SLH-DSA: unknown option "acountType"'
    );
  });

  test('refuses an unknown account type', () => {
    expect(() => parseSlhDsaOptions({ accountType: 'shake' })).toThrow(
      `SLH-DSA: unknown accountType "shake" (expected 'blake2s' or 'blake2s-tagged')`
    );
  });
});
