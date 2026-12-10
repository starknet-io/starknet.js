import { CairoBytes31 } from '../../../src';
import { ownershipAcceptanceHash } from '../../../src/slh-dsa/ownership';
import testData from '../../../__mocks__/slhDsa/blake2sTestData.json';
import taggedData from '../../../__mocks__/slhDsa/blake2sTaggedTestData.json';

describe('ownershipAcceptanceHash of the SLH-DSA account', () => {
  test("gives the value of OpenZeppelin's reference data for a migration (no current key)", () => {
    // The formula does not depend on the signature scheme. The value comes from the reference data
    // of OpenZeppelin Contracts for Cairo v4.1.0-rc.0 (migration_fixture.cairo).
    const address = CairoBytes31.fromText('FALCON_MIGRATION').toBigInt();
    expect(ownershipAcceptanceHash(address, [])).toBe(
      '0x4cd1d8e37687d438b941364f25ae8c1d3198903239a23dd49add4f3c250a61b'
    );
  });

  test('gives the value of the reference data of SlhBlake2s128sAccountUpgradeable for a key change', () => {
    expect(ownershipAcceptanceHash(taggedData.accountAddress, taggedData.packedPublicKeyA)).toBe(
      taggedData.acceptHashAToB
    );
  });

  test('gives the value of the reference data of SlhBlake2s128sAccountUpgradeable for a migration', () => {
    expect(ownershipAcceptanceHash(taggedData.migrationAddress, [])).toBe(
      taggedData.acceptHashMigration
    );
  });

  test('accepts a current key of 2 felts', () => {
    expect(ownershipAcceptanceHash('0x123', testData.packedPublicKeyA)).toMatch(/^0x[0-9a-f]+$/);
  });

  test('refuses a current key of another length', () => {
    expect(() => ownershipAcceptanceHash('0x123', new Array(29).fill('0x1'))).toThrow(
      'SLH-DSA: current public key must have 2 felts, or none'
    );
  });
});
