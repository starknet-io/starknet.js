import { config } from '../global/config';
import { NetworkName, RPC_DEFAULT_NODES, SupportedRpcVersion } from '../global/constants';
import { logger } from '../global/logger';
import {
  Abi,
  BlockIdentifier,
  BlockTag,
  CompiledContract,
  CompiledSierra,
  ContractClass,
  LegacyContractClass,
  RPC,
  SierraContractClass,
} from '../types';
import assert from './assert';
import { CairoFelt252 } from './cairoDataTypes/felt';
import { isSierra } from './contract';
import { formatSpaces } from './hash';
import { parse, stringify } from './json';
import { assertInRange, isHex, isStringWholeNumber } from './num';
import { toApiVersion } from './resolve';
import { compressProgram } from './stark';
import { isBigInt, isInteger, isNumber, isString } from './typed';

/**
 * Helper - Async Sleep for 'delay' time
 *
 * @param {number} delay - Number of milliseconds to delay
 * @returns {Promise<unknown>}
 * @example
 * ```typescript
 * await provider.wait(1000) // 1000 milliseconds == 1 second
 * ```
 */
export function wait(delay: number): Promise<unknown> {
  return new Promise((res) => {
    setTimeout(res, delay);
  });
}

/**
 * Create Sierra compressed Contract Class from a given Compiled Sierra
 *
 * CompiledSierra -> SierraContractClass
 *
 * @param {CompiledSierra} contract sierra code from the Cairo compiler
 * @returns {SierraContractClass} compressed Sierra
 * @example
 * ```typescript
 * const result = provider.createSierraContractClass({
    "sierra_program": [
        "0x1",
        "0x4",
        "0x0",
        "0x2",
        "0x4",
        "0x1",
        "0x3b4",
        "0x4c",
        "0x65",
        "0x52616e6765436865636b",...})
 * // result = {sierra_program: 'H4sIAAAAAAAAA6x9WZbsrI7uVGqd53qgb8ZynwzYY7jDv5JAAmxHZuQ+96yq/L0jIzEINZ8axP/5j/q/+j//+z/wH9f/o/p/zPbh+Iot49+u9v8G3//rTdDhDDF4Z0MKPthQ+m+S2v6n1S//638VvdXW2PQ6RvxuDG+jiybCXKJ7Hef6ZRi9E+Q89WmKLilfqbrsL6PUCf8...}
 * ```
 */
export async function createSierraContractClass(
  contract: CompiledSierra
): Promise<SierraContractClass> {
  if (contract.abi === undefined || contract.abi === null) {
    throw Error('Invalid Sierra contract: the "abi" field is missing');
  }
  const result = { ...contract } as any;
  delete result.sierra_program_debug_info;
  result.abi = formatSpaces(stringify(contract.abi));
  result.sierra_program = formatSpaces(stringify(contract.sierra_program));
  result.sierra_program = await compressProgram(result.sierra_program);
  return result;
}

/**
 * Create a compressed contract from a given compiled Cairo 0 & 1 contract or a string.
 * Parse contract string to json and compile contract.sierra_program or contract.program property
 * @param {CompiledContract | string} contract - Compiled Cairo 0 or Cairo 1 contract, or string
 * @returns {ContractClass} Cairo 0 or Cairo 1 compressed contract
 * @example
 * ```typescript
 * const result = provider.parseContract({
    "sierra_program": [
        "0x1",
        "0x4",
        "0x0",
        "0x2",
        "0x4",
        "0x1",
        "0x3b4",
        "0x4c",
        "0x65",
        "0x52616e6765436865636b",...})
 * // result = {sierra_program: 'H4sIAAAAAAAAA6x9WZbsrI7uVGqd53qgb8ZynwzYY7jDv5JAAmxHZuQ+96yq/L0jIzEINZ8axP/5j/q/+j//+z/wH9f/o/p/zPbh+Iot49+u9v8G3//rTdDhDDF4Z0MKPthQ+m+S2v6n1S//638VvdXW2PQ6RvxuDG+jiybCXKJ7Hef6ZRi9E+Q89WmKLilfqbrsL6PUCf8...}
 * ```
 */
export async function parseContract(contract: CompiledContract | string): Promise<ContractClass> {
  const parsedContract = isString(contract) ? (parse(contract) as CompiledContract) : contract;

  // Cairo 0 specific: when Cairo 0 support is dropped, remove this branch.
  // Declaring a Cairo 0 contract is already refused.
  if (!isSierra(contract)) {
    return {
      ...parsedContract,
      ...('program' in parsedContract && {
        program: await compressProgram(parsedContract.program),
      }),
    } as LegacyContractClass;
  }

  return (await createSierraContractClass(parsedContract as CompiledSierra)) as SierraContractClass;
}

/**
 * Extract the ABI from a given ContractClass.
 * @param contract ContractClass
 * @returns Abi
 */
export function extractAbi(contract: ContractClass): Abi {
  return isString(contract.abi) ? parse(contract.abi) : contract.abi;
}

/**
 * Return randomly select available public node
 * @param {NetworkName} networkName NetworkName
 * @returns {string} default node url
 * @example
 * ```typescript
 * const result= provider.getDefaultNodeUrl(constants.NetworkName.SN_MAIN);
 * // console : "Using default public node url, please provide nodeUrl in provider options!"
 * // result = "https://api.zan.top/public/starknet-mainnet/rpc/v0_10"
 * ```
 */
export const getDefaultNodeUrl = (
  networkName?: NetworkName,
  rpcVersion?: SupportedRpcVersion
): string => {
  logger.info('Using default public node url, please provide nodeUrl in provider options!');
  const rpcNodes = getDefaultNodes(rpcVersion ?? config.get('rpcVersion'));

  const nodes = rpcNodes[networkName ?? NetworkName.SN_SEPOLIA];
  const randIdx = Math.floor(Math.random() * nodes.length);
  return nodes[randIdx];
};

/**
 * return Defaults RPC Nodes endpoints
 */
export function getDefaultNodes(rpcVersion: SupportedRpcVersion) {
  const apiVersion = toApiVersion(rpcVersion);
  return Object.fromEntries(
    Object.entries(RPC_DEFAULT_NODES).map(([key, urls]) => [
      key,
      urls.map((url) => `${url}${apiVersion}`),
    ])
  );
}

/**
 * Return supported RPC versions
 * @returns {SupportedRpcVersion[]} available RPC versions
 */
export function getSupportedRpcVersions(): SupportedRpcVersion[] {
  return [...new Set(Object.values(SupportedRpcVersion))];
}

export const validBlockTags = Object.values(BlockTag);

/**
 * A Block reads the identifier of a block, and gives it in the form that an RPC request expects.
 *
 * - A number, or a string of digits, is a block number. `identifier` returns `{ block_number: 631581 }`.
 * - A hex string or a bigint is a block hash. A block hash is a felt. `identifier` returns
 *   `{ block_hash: '0x…' }`, with a lowercase `0x` and without leading zeros, as the RPC
 *   specification asks.
 * - A block tag (`'latest'`, `'pre_confirmed'` or `'l1_accepted'`) stays a tag. `identifier` returns it.
 * - `null` and `undefined` mean `'latest'`.
 *
 * A Block cannot be changed after its creation. For another block, create a new Block.
 * @example
 * ```typescript
 * const result = new provider.Block('631581').identifier;
 * // result = { block_number: 631581 }
 * ```
 */
export class Block {
  /** It holds the block hash when the block is given by its hash. Otherwise, it is null. */
  readonly hash: string | null = null;

  /** It holds the block number when the block is given by its number. Otherwise, it is null. */
  readonly number: number | null = null;

  /** It holds the block tag when the block is given by a tag. Otherwise, it is null. */
  readonly tag: BlockTag | null = null;

  /**
   * Create a Block.
   * @param {BlockIdentifier} _identifier the block number, the block hash or the block tag.
   * `null` and `undefined` mean `'latest'`.
   * @throws {Error} The identifier names no block. It is an empty string, a text that is not a
   * block tag, a hash that is not a felt (`'0x'`, a negative bigint, or a value larger than the
   * largest felt), a number that is not an integer, a negative number, a number larger than
   * `Number.MAX_SAFE_INTEGER`, or a value that is not a string, a number or a bigint.
   * @example
   * ```typescript
   * const result = new provider.Block('0X0abc').identifier;
   * // result = { block_hash: '0xabc' }
   *
   * new provider.Block(1.5);
   * // throws Error: Block number (1.5) must be an integer
   * ```
   */
  constructor(_identifier: BlockIdentifier) {
    if (isString(_identifier)) {
      if (isStringWholeNumber(_identifier)) {
        this.number = parseInt(_identifier, 10);
      } else if (isHex(_identifier)) {
        // A block hash is a felt. CairoFelt252 refuses '0x' and a value out of the felt range.
        // It also writes the hash with a lowercase 0x and without leading zeros.
        this.hash = new CairoFelt252(_identifier).toHexString();
      } else {
        assert(
          validBlockTags.includes(_identifier as BlockTag),
          `Block identifier unmanaged: '${_identifier}'`
        );
        this.tag = _identifier as BlockTag;
      }
    } else if (isBigInt(_identifier)) {
      this.hash = new CairoFelt252(_identifier).toHexString();
    } else if (isNumber(_identifier)) {
      this.number = _identifier;
    } else {
      // null and undefined mean 'latest'. Another value, like an object or a boolean, names no block.
      assert(
        _identifier === null || _identifier === undefined,
        `Block identifier unmanaged: ${_identifier}`
      );
      this.tag = BlockTag.LATEST;
    }

    // A block number comes from a number or from a string of digits: check it in both cases.
    if (this.number !== null) {
      assert(isInteger(this.number), `Block number (${_identifier}) must be an integer`);
      assertInRange(this.number, 0, Number.MAX_SAFE_INTEGER, 'block number');
    }

    // A Block cannot be changed after its creation.
    Object.freeze(this);
  }

  /**
   * @returns {RPC.BLOCK_ID} the block in the form of the `block_id` of an RPC request:
   * `{ block_number: number }`, `{ block_hash: string }` or a block tag.
   * @example
   * ```typescript
   * const result = new provider.Block(56789).identifier;
   * // result = { block_number: 56789 }
   * ```
   */
  get identifier(): RPC.BLOCK_ID {
    if (this.number !== null) {
      return { block_number: this.number };
    }

    if (this.hash !== null) {
      return { block_hash: this.hash };
    }

    // The constructor fills one field. When number and hash are null, tag holds the block tag.
    return this.tag as BlockTag;
  }
}
