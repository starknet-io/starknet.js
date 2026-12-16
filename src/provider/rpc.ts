import { RPC09, RPC0102, RPC0103, RPC0104, RPC0105 } from '../channel';
import { config } from '../global/config';
import { SupportedRpcVersion, type SupportedRpcVersion0_10 } from '../global/constants';
import { logger } from '../global/logger';
import {
  AccountInvocations,
  BigNumberish,
  Block,
  BlockIdentifier,
  BlockTag,
  Call,
  ContractClassIdentifier,
  ContractClassResponse,
  ContractVersion,
  DeclareContractTransaction,
  DeployAccountContractTransaction,
  type GasPrices,
  GetBlockResponse,
  getContractVersionOptions,
  getEstimateFeeBulkOptions,
  getSimulateTransactionOptions,
  GetTransactionReceiptResponse,
  GetTxReceiptResponseWithoutHelper,
  Invocation,
  Invocations,
  InvocationsDetailsWithNonce,
  PreConfirmedBlock,
  PreConfirmedStateUpdate,
  RPC,
  RpcProviderOptions,
  type Signature,
  StateUpdate,
  StateUpdateResponse,
  type TypedData,
  waitForTransactionOptions,
} from '../types';
import { ETransactionType, RPCSPEC0105, RPCSPEC09 } from '../types/api';
import assert from '../utils/assert';
import { extractContractHashes, isSierra } from '../utils/contract';
import { utf8ToBigInt } from '../utils/encode';
import { LibraryError } from '../utils/errors';
import { solidityUint256PackedKeccak256 } from '../utils/hash';
import { toHex } from '../utils/num';
import { wait } from '../utils/provider';
import { isSupportedSpecVersion, isVersion, toReleaseVersion } from '../utils/resolve';
import { RPCResponseParser } from './modules/responseParser';
import { getTipStatsFromBlocks, TipAnalysisOptions, TipEstimate } from './modules/tip';
import { createTransactionReceipt } from '../utils/transactionReceipt/transactionReceipt';
import { ProviderInterface } from './interface';
import type {
  DeclaredTransaction,
  DeployedAccountTransaction,
  InvokedTransaction,
  L1_HANDLER_TXN,
  TransactionWithHash,
} from './types/spec.type';
import { verifyMessageInStarknet } from './modules/verifyMessageInStarknet';
import { getGasPrices } from './modules';
import { PluginManager } from '../plugins/manager';
import { defaultPlugins } from '../plugins/defaults';
import type { StarknetPlugin } from '../plugins/types';
import type { StarknetIdProviderMethods } from '../plugins/starknet-id';
import type { BrotherIdProviderMethods } from '../plugins/brother-id';
import type { FastExecuteProviderMethods } from '../plugins/fast-execute';

// Same-module declaration merging surfaces the default plugin methods on the
// RpcProvider type. This must live here (next to the class) rather than in a
// `declare module '../provider/rpc'` block, because cross-module augmentation
// with relative paths does not survive the bundled `.d.ts` emitted by tsup.
export interface RpcProvider
  extends StarknetIdProviderMethods, BrotherIdProviderMethods, FastExecuteProviderMethods {}

export class RpcProvider implements ProviderInterface {
  public responseParser: RPCResponseParser;

  public channel:
    | RPC09.RpcChannel
    | RPC0102.RpcChannel
    | RPC0103.RpcChannel
    | RPC0104.RpcChannel
    | RPC0105.RpcChannel;

  /** @internal Plugin management infrastructure */
  public readonly pluginManager: PluginManager;

  constructor(optionsOrProvider?: RpcProviderOptions | ProviderInterface | RpcProvider) {
    this.pluginManager = new PluginManager();

    if (optionsOrProvider && 'channel' in optionsOrProvider) {
      this.channel = optionsOrProvider.channel;
      this.responseParser =
        'responseParser' in optionsOrProvider
          ? optionsOrProvider.responseParser
          : new RPCResponseParser();

      // When constructing from an existing provider, re-install its plugins
      if ('pluginManager' in optionsOrProvider) {
        const sourceManager = (optionsOrProvider as RpcProvider).pluginManager;
        Array.from(sourceManager.plugins.values()).forEach((plugin) => {
          this.pluginManager.installOnProvider(plugin, this);
        });
      }
    } else {
      const options = optionsOrProvider as RpcProviderOptions | undefined;
      if (options && options.specVersion) {
        if (isVersion('0.9', options.specVersion)) {
          this.channel = new RPC09.RpcChannel({ ...options, waitMode: false });
        } else if (isVersion('0.10', options.specVersion)) {
          this.channel = new RPC0105.RpcChannel({ ...options, waitMode: false });
        } else throw new Error(`unsupported channel for spec version: ${options.specVersion}`);
      } else if (isVersion('0.9', config.get('rpcVersion'))) {
        // default channel when unspecified
        this.channel = new RPC09.RpcChannel({ ...options, waitMode: false });
      } else if (isVersion('0.10', config.get('rpcVersion'))) {
        // default channel when unspecified
        this.channel = new RPC0105.RpcChannel({ ...options, waitMode: false });
      } else throw new Error('unable to define spec version for channel');

      this.responseParser = new RPCResponseParser(options?.resourceBoundsOverhead);

      // Install plugins
      const plugins = options?.plugins === false ? [] : (options?.plugins ?? defaultPlugins);
      plugins.forEach((plugin) => {
        this.pluginManager.installOnProvider(plugin, this);
      });
    }
  }

  /**
   * auto configure channel based on provided node
   * leave space for other async before constructor
   */
  // NOTE: the generic T and 'this' reference are used so that the expanded class is generated when a mixin is applied
  static async create<T extends RpcProvider>(
    this: { new (...args: ConstructorParameters<typeof RpcProvider>): T },
    optionsOrProvider?: RpcProviderOptions
  ): Promise<T> {
    const channel = new RPC09.RpcChannel({ ...optionsOrProvider });
    const spec = await channel.getSpecVersion();
    // a node can report a pre-release of a spec version (ex. '0.10.3-rc.0'), which the
    // SDK handles as the release it is a candidate for
    const specVersion = toReleaseVersion(spec);

    // Optimistic Warning in case of the patch version
    if (!isSupportedSpecVersion(specVersion)) {
      logger.warn(`Using incompatible node spec version ${spec}`);
    }

    if (isVersion('0.9', specVersion)) {
      return new this({
        ...optionsOrProvider,
        specVersion: specVersion as SupportedRpcVersion,
      }) as T;
    }
    if (isVersion('0.10', specVersion)) {
      return new this({
        ...optionsOrProvider,
        // forward the version the node reports, not the newest revision the SDK implements
        specVersion: specVersion as SupportedRpcVersion,
      }) as T;
    }

    throw new LibraryError(
      `Provided RPC node specification version ${spec} is not compatible with the SDK. SDK supported RPC versions ${Object.keys(SupportedRpcVersion).toString()}`
    );
  }

  /**
   * Install a plugin at runtime. Returns the instance typed with plugin methods.
   *
   * @example
   * ```typescript
   * const provider = new RpcProvider({ nodeUrl: '...' })
   *   .use(myPlugin());
   * provider.myMethod(); // typed
   * ```
   */
  public use<T extends Record<string, any>>(plugin: StarknetPlugin<T, any>): this & T {
    this.pluginManager.installOnProvider(plugin, this);
    return this as this & T;
  }

  public async fetch(method: string, params?: object, id: string | number = 0) {
    // Run beforeRequest hooks
    const hookResult = this.pluginManager.runProviderHook('beforeRequest', { method, params });
    const finalMethod = hookResult?.method ?? method;
    const finalParams = hookResult?.params ?? params;

    const result = await this.channel.fetch(finalMethod, finalParams, id);

    // Run afterRequest hooks
    const afterResult = this.pluginManager.runProviderHook('afterRequest', {
      method: finalMethod,
      params: finalParams,
      result,
    });

    return afterResult ?? result;
  }

  public async getChainId() {
    return this.channel.getChainId();
  }

  public readSpecVersion() {
    return this.channel.readSpecVersion();
  }

  public async getSpecVersion() {
    return this.channel.getSpecVersion();
  }

  public setUpSpecVersion() {
    return this.channel.setUpSpecVersion();
  }

  public async getStarknetVersion(blockIdentifier?: BlockIdentifier) {
    return this.channel.getStarknetVersion(blockIdentifier);
  }

  public async getNonceForAddress(
    contractAddress: BigNumberish,
    blockIdentifier?: BlockIdentifier
  ) {
    return this.channel.getNonceForAddress(contractAddress, blockIdentifier);
  }

  // Same order as in ProviderInterface: TypeDoc copies its comments to these overloads by position.
  public async getBlock(blockIdentifier: 'pre_confirmed'): Promise<PreConfirmedBlock>;
  public async getBlock(blockIdentifier: 'latest'): Promise<Block>;
  public async getBlock(): Promise<Block>;
  public async getBlock(blockIdentifier: BlockIdentifier): Promise<GetBlockResponse>;
  public async getBlock(blockIdentifier?: BlockIdentifier) {
    return this.channel
      .getBlockWithTxHashes(blockIdentifier)
      .then(this.responseParser.parseGetBlockResponse);
  }

  public async getBlockLatestAccepted() {
    return this.channel.getBlockLatestAccepted();
  }

  public async getBlockNumber() {
    return this.channel.getBlockNumber();
  }

  public async getBlockWithTxHashes(blockIdentifier?: BlockIdentifier) {
    return this.channel.getBlockWithTxHashes(blockIdentifier);
  }

  public async getBlockWithTxs(
    blockIdentifier?: BlockIdentifier,
    options?: { includeProofFacts?: boolean }
  ) {
    if (this.channel instanceof RPC0102.RpcChannel) {
      return this.channel.getBlockWithTxs(blockIdentifier, options);
    }
    return this.channel.getBlockWithTxs(blockIdentifier);
  }

  public async waitForBlock(
    blockIdentifier: BlockIdentifier = BlockTag.LATEST,
    retryInterval: number = 5000
  ) {
    if (blockIdentifier === BlockTag.LATEST) return;
    const currentBlock = await this.getBlockNumber();
    const targetBlock =
      blockIdentifier === BlockTag.PRE_CONFIRMED
        ? currentBlock + 1
        : Number(toHex(blockIdentifier as BigNumberish));
    if (targetBlock <= currentBlock) return;
    const { retries } = this.channel;
    let retriesCount = retries;
    let isTargetBlock: boolean = false;
    while (!isTargetBlock) {
      // eslint-disable-next-line no-await-in-loop
      const currBlock = await this.getBlockNumber();
      if (currBlock >= targetBlock) {
        isTargetBlock = true;
      } else {
        // eslint-disable-next-line no-await-in-loop
        await wait(retryInterval);
      }
      retriesCount -= 1;
      if (retriesCount <= 0) {
        throw new Error(`waitForBlock() timed-out after ${retries} tries.`);
      }
    }
  }

  public async getL1GasPrice(blockIdentifier?: BlockIdentifier) {
    return this.channel
      .getBlockWithTxHashes(blockIdentifier)
      .then(this.responseParser.parseL1GasPriceResponse);
  }

  /**
   * Get the gas prices related to a block.
   * @param {BlockIdentifier} [blockIdentifier = this.identifier]
   * @returns {Promise<GasPrices>} an object with l1DataGasPrice, l1GasPrice, l2GasPrice properties (all bigint type).
   * @example
   * ```ts
   * const result = await myProvider.getGasPrices();
   * // result = { l1DataGasPrice: 3039n, l1GasPrice: 55590341542890n, l2GasPrice: 8441845008n }
   * ```
   */
  public async getGasPrices(
    blockIdentifier: BlockIdentifier = this.channel.blockIdentifier
  ): Promise<GasPrices> {
    return getGasPrices(this.channel, blockIdentifier);
  }

  public async getL1MessageHash(l2TxHash: BigNumberish): Promise<string> {
    const transaction = (await this.channel.getTransactionByHash(l2TxHash)) as TransactionWithHash;
    assert(transaction.type === 'L1_HANDLER', 'This L2 transaction is not a L1 message.');
    const { calldata, contract_address, entry_point_selector, nonce } =
      transaction as L1_HANDLER_TXN;
    const params = [
      calldata[0],
      contract_address,
      nonce,
      entry_point_selector,
      calldata.length - 1,
      ...calldata.slice(1),
    ];
    return solidityUint256PackedKeccak256(params);
  }

  public async getBlockWithReceipts(
    blockIdentifier?: BlockIdentifier,
    options?: { includeProofFacts?: boolean }
  ) {
    if (this.channel instanceof RPC0102.RpcChannel) {
      return this.channel.getBlockWithReceipts(blockIdentifier, options);
    }
    return this.channel.getBlockWithReceipts(blockIdentifier);
  }

  public getStateUpdate = this.getBlockStateUpdate;

  public async getBlockStateUpdate(): Promise<StateUpdate>;
  public async getBlockStateUpdate(
    blockIdentifier: 'pre_confirmed'
  ): Promise<PreConfirmedStateUpdate>;
  public async getBlockStateUpdate(blockIdentifier: 'latest'): Promise<StateUpdate>;
  public async getBlockStateUpdate(
    blockIdentifier?: BlockIdentifier,
    contractAddresses?: BigNumberish[]
  ): Promise<StateUpdateResponse>;
  public async getBlockStateUpdate(
    blockIdentifier?: BlockIdentifier,
    contractAddresses?: BigNumberish[]
  ) {
    return this.channel.getBlockStateUpdate(blockIdentifier, contractAddresses);
  }

  public async getBlockTransactionsTraces(
    blockIdentifier?: BlockIdentifier,
    options?: { returnInitialReads?: boolean }
  ) {
    if (this.channel instanceof RPC0102.RpcChannel) {
      return this.channel.getBlockTransactionsTraces(blockIdentifier, options);
    }
    return this.channel.getBlockTransactionsTraces(blockIdentifier);
  }

  public async getBlockTransactionCount(blockIdentifier?: BlockIdentifier) {
    return this.channel.getBlockTransactionCount(blockIdentifier);
  }

  public async getTransaction(txHash: BigNumberish, options?: { includeProofFacts?: boolean }) {
    return this.getTransactionByHash(txHash, options);
  }

  public async getTransactionByHash(
    txHash: BigNumberish,
    options?: { includeProofFacts?: boolean }
  ) {
    if (this.channel instanceof RPC0102.RpcChannel) {
      return this.channel.getTransactionByHash(txHash, options);
    }
    return this.channel.getTransactionByHash(txHash);
  }

  public async getTransactionByBlockIdAndIndex(
    blockIdentifier: BlockIdentifier,
    index: number,
    options?: { includeProofFacts?: boolean }
  ) {
    if (this.channel instanceof RPC0102.RpcChannel) {
      return this.channel.getTransactionByBlockIdAndIndex(blockIdentifier, index, options);
    }
    return this.channel.getTransactionByBlockIdAndIndex(blockIdentifier, index);
  }

  public async getTransactionReceipt(txHash: BigNumberish): Promise<GetTransactionReceiptResponse> {
    const txReceiptWoHelper = await this.channel.getTransactionReceipt(txHash);
    const txReceiptWoHelperModified =
      this.responseParser.parseTransactionReceipt(txReceiptWoHelper);
    return createTransactionReceipt(txReceiptWoHelperModified);
  }

  public async getTransactionTrace<V extends SupportedRpcVersion = SupportedRpcVersion>(
    txHash: BigNumberish
  ): Promise<
    V extends SupportedRpcVersion0_10 ? RPCSPEC0105.TRANSACTION_TRACE : RPCSPEC09.TRANSACTION_TRACE
  >;
  public async getTransactionTrace(
    txHash: BigNumberish
  ): Promise<RPCSPEC0105.TRANSACTION_TRACE | RPCSPEC09.TRANSACTION_TRACE>;
  public async getTransactionTrace(
    txHash: BigNumberish
  ): Promise<RPCSPEC0105.TRANSACTION_TRACE | RPCSPEC09.TRANSACTION_TRACE> {
    return this.channel.getTransactionTrace(txHash);
  }

  public async getTransactionStatus(transactionHash: BigNumberish) {
    return this.channel.getTransactionStatus(transactionHash);
  }

  public async getSimulateTransaction(
    invocations: AccountInvocations,
    options?: getSimulateTransactionOptions
  ) {
    // can't be named simulateTransaction because of argument conflict with account
    return this.channel
      .simulateTransaction(invocations, options)
      .then((r) => this.responseParser.parseSimulateTransactionResponse(r));
  }

  public async waitForTransaction(
    txHash: BigNumberish,
    options?: waitForTransactionOptions
  ): Promise<GetTransactionReceiptResponse> {
    const receiptWoHelper = (await this.channel.waitForTransaction(
      txHash,
      options
    )) as GetTxReceiptResponseWithoutHelper;

    return createTransactionReceipt(receiptWoHelper);
  }

  public async getStorageAt(
    contractAddress: BigNumberish,
    key: BigNumberish,
    blockIdentifier?: BlockIdentifier,
    responseFlags?: RPCSPEC0105.STORAGE_RESPONSE_FLAG[]
  ) {
    const result = await this.channel.getStorageAt(
      contractAddress,
      key,
      blockIdentifier,
      responseFlags
    );
    return this.responseParser.parseStorageResponse(result);
  }

  public async getClassHashAt(contractAddress: BigNumberish, blockIdentifier?: BlockIdentifier) {
    return this.channel.getClassHashAt(contractAddress, blockIdentifier);
  }

  public async getClassByHash(classHash: BigNumberish) {
    return this.getClass(classHash);
  }

  public async getClass(classHash: BigNumberish, blockIdentifier?: BlockIdentifier) {
    return this.channel
      .getClass(classHash, blockIdentifier)
      .then(this.responseParser.parseContractClassResponse);
  }

  public async getClassAt(contractAddress: BigNumberish, blockIdentifier?: BlockIdentifier) {
    return this.channel
      .getClassAt(contractAddress, blockIdentifier)
      .then(this.responseParser.parseContractClassResponse);
  }

  public async getContractVersion(
    contractAddress: BigNumberish,
    classHash?: undefined,
    options?: getContractVersionOptions
  ): Promise<ContractVersion>;
  public async getContractVersion(
    contractAddress: undefined,
    classHash: BigNumberish,
    options?: getContractVersionOptions
  ): Promise<ContractVersion>;

  public async getContractVersion(
    contractAddress?: BigNumberish,
    classHash?: BigNumberish,
    {
      blockIdentifier = this.channel.blockIdentifier,
      compiler = true,
    }: getContractVersionOptions = {}
  ): Promise<ContractVersion> {
    let contractClass: ContractClassResponse;
    if (contractAddress) {
      contractClass = await this.getClassAt(contractAddress, blockIdentifier);
    } else if (classHash) {
      contractClass = await this.getClass(classHash, blockIdentifier);
    } else {
      throw Error('getContractVersion require contractAddress or classHash');
    }

    if (isSierra(contractClass)) {
      if (compiler) {
        // The Cairo compiler writes versions at the start of the Sierra program.
        // Any start not handled below gives an unknown compiler (undefined): no guess, no error.
        try {
          const program = contractClass.sierra_program;
          const firstFelt = BigInt(program[0]);
          // Oldest format (Sierra 0.1.0, Cairo 1.0.0-alpha): the program starts with the text
          // '0.1.0', that is 0x302e312e30, and gives no compiler version.
          // Example: __mocks__/cairo/complexInput/complex_sierra.sierra.json
          if (firstFelt === utf8ToBigInt('0.1.0')) return { cairo: '1', compiler: '1' };
          // Since Cairo 1.0.0-rc0: the first 6 felts are the Sierra version, then the compiler
          // version. 0x1, 0x6, 0x0, 0x2, 0x8, 0x2 is Sierra 1.6.0, compiled by Cairo 2.8.2.
          // So the 4th felt is the major version of the compiler.
          const compilerMajor = BigInt(program[3]);
          if (firstFelt === 1n && compilerMajor === 1n) return { cairo: '1', compiler: '1' };
          if (firstFelt === 1n && compilerMajor === 2n) return { cairo: '1', compiler: '2' };
        } catch {
          // The program is not a list of felts: the compiler is unknown.
        }
      }
      return { cairo: '1', compiler: undefined };
    }
    // Cairo 0 specific: when Cairo 0 support is dropped, keep this result only if Starknet still
    // holds Cairo 0 contracts; otherwise remove it.
    return { cairo: '0', compiler: '0' };
  }

  /**
   * Estimates the fee for a given INVOKE transaction
   *
   * @param invocation the invocation object containing:
   * - contractAddress - the address of the contract
   * - entrypoint - (optional) the entrypoint of the contract
   * - calldata - (optional, defaults to []) the calldata
   * - signature - (optional, defaults to []) the signature
   * @param details - optional details containing:
   * - nonce - optional nonce
   * - version - optional version
   * @param blockIdentifier - (optional) block identifier
   * @param skipValidate - (optional) skip cairo __validate__ method
   * @returns the estimated fee
   * @deprecated This method only calls `getEstimateFeeBulk` with one transaction. Use
   * {@link RpcProvider.getEstimateFeeBulk | getEstimateFeeBulk} instead (see the example).
   * This method will be removed in a future major version, not before v13.
   * @example
   * ```typescript
   * const feeEstimate = await provider.getInvokeEstimateFee(invocation, details);
   * // Equivalent to:
   * const [feeEstimate] = await provider.getEstimateFeeBulk([{ type: TransactionType.INVOKE, ...invocation, ...details }]);
   * ```
   * @remarks This method is an alias that calls getEstimateFeeBulk with a single transaction
   */
  public async getInvokeEstimateFee(
    invocation: Invocation,
    details: InvocationsDetailsWithNonce,
    blockIdentifier?: BlockIdentifier,
    skipValidate?: boolean
  ) {
    return (
      await this.getEstimateFeeBulk(
        [{ type: ETransactionType.INVOKE, ...invocation, ...details }],
        { blockIdentifier, skipValidate }
      )
    )[0]; // Return the first (and only) estimate
  }

  /**
   * Estimates the fee for a given DECLARE transaction
   *
   * @param invocation transaction payload to be declared containing:
   * - compiled contract code
   * - sender address
   * - signature - (defaults to []) the signature
   * @param details - optional details containing:
   * - nonce
   * - version - optional version
   * @param blockIdentifier - (optional) block identifier
   * @param skipValidate - (optional) skip cairo __validate__ method
   * @returns the estimated fee
   * @deprecated This method only calls `getEstimateFeeBulk` with one transaction. Use
   * {@link RpcProvider.getEstimateFeeBulk | getEstimateFeeBulk} instead (see the example).
   * This method will be removed in a future major version, not before v13.
   * @example
   * ```typescript
   * const feeEstimate = await provider.getDeclareEstimateFee(transaction, details);
   * // Equivalent to:
   * const [feeEstimate] = await provider.getEstimateFeeBulk([{ type: TransactionType.DECLARE, ...transaction, ...details }]);
   * ```
   * @remarks This method is an alias that calls getEstimateFeeBulk with a single transaction
   */
  public async getDeclareEstimateFee(
    invocation: DeclareContractTransaction,
    details: InvocationsDetailsWithNonce,
    blockIdentifier?: BlockIdentifier,
    skipValidate?: boolean
  ) {
    return (
      await this.getEstimateFeeBulk(
        [{ type: ETransactionType.DECLARE, ...invocation, ...details }],
        { blockIdentifier, skipValidate }
      )
    )[0]; // Return the first (and only) estimate
  }

  /**
   * Estimates the fee for a given DEPLOY_ACCOUNT transaction
   *
   * @param invocation transaction payload to be deployed containing:
   * - classHash
   * - constructorCalldata
   * - addressSalt
   * - signature - (defaults to []) the signature
   * @param details - optional details containing:
   * - nonce
   * - version - optional version
   * @param blockIdentifier - (optional) block identifier
   * @param skipValidate - (optional) skip cairo __validate__ method
   * @returns the estimated fee
   * @deprecated This method only calls `getEstimateFeeBulk` with one transaction. Use
   * {@link RpcProvider.getEstimateFeeBulk | getEstimateFeeBulk} instead (see the example).
   * This method will be removed in a future major version, not before v13.
   * @example
   * ```typescript
   * const feeEstimate = await provider.getDeployAccountEstimateFee(transaction, details);
   * // Equivalent to:
   * const [feeEstimate] = await provider.getEstimateFeeBulk([{ type: TransactionType.DEPLOY_ACCOUNT, ...transaction, ...details }]);
   * ```
   * @remarks This method is an alias that calls getEstimateFeeBulk with a single transaction
   */
  public async getDeployAccountEstimateFee(
    invocation: DeployAccountContractTransaction,
    details: InvocationsDetailsWithNonce,
    blockIdentifier?: BlockIdentifier,
    skipValidate?: boolean
  ) {
    return (
      await this.getEstimateFeeBulk(
        [{ type: ETransactionType.DEPLOY_ACCOUNT, ...invocation, ...details }],
        { blockIdentifier, skipValidate }
      )
    )[0]; // Return the first (and only) estimate
  }

  public async getEstimateFeeBulk(
    invocations: AccountInvocations,
    options?: getEstimateFeeBulkOptions
  ) {
    return this.channel
      .getEstimateFee(invocations, options)
      .then((r) => this.responseParser.parseFeeEstimateBulkResponse(r));
  }

  public async invokeFunction(
    functionInvocation: Invocation,
    details: InvocationsDetailsWithNonce
  ) {
    return this.channel.invoke(functionInvocation, details) as Promise<InvokedTransaction>;
  }

  /**
   * Submit a pre-signed INVOKE_TXN_V3 transaction to the network.
   *
   * Broadcasts a transaction previously built and signed by `Account.getSignedTransaction()`.
   * Fees are already included in the signed transaction and will not be re-estimated.
   *
   * @param transaction - A fully signed `RPC.INVOKE_TXN_V3` object, as returned by `Account.getSignedTransaction()`
   *
   * @returns The transaction hash if `waitMode` is disabled (default), or the transaction receipt if `waitMode` is enabled.
   *
   * @remarks
   * - The transaction must be signed before calling this method ; use `Account.getSignedTransaction()` to produce it.
   * - Resubmitting the same signed transaction (same nonce) will be rejected by the network.
   * - If `waitMode` is enabled on the provider, this method waits for the transaction to be included in a block before returning.
   *
   * @example
   * ```typescript
   * const signedTx = await account.getSignedTransaction([
   *   { contractAddress: erc20Address, entrypoint: 'transfer', calldata: [recipient, amount, 0] }
   * ]);
   * // inspect or store signedTx, then submit when ready:
   * const { transaction_hash } = await provider.invokeSignedTx(signedTx);
   * await provider.waitForTransaction(transaction_hash);
   * ```
   */
  public async invokeSignedTx(transaction: RPC.INVOKE_TXN_V3) {
    return this.channel.invokeSignedTx(transaction) as Promise<InvokedTransaction>;
  }

  public async declareContract(
    transaction: DeclareContractTransaction,
    details: InvocationsDetailsWithNonce
  ) {
    return this.channel.declare(transaction, details) as Promise<DeclaredTransaction>;
  }

  public async deployAccountContract(
    transaction: DeployAccountContractTransaction,
    details: InvocationsDetailsWithNonce
  ) {
    return this.channel.deployAccount(transaction, details) as Promise<DeployedAccountTransaction>;
  }

  public async callContract(call: Call, blockIdentifier?: BlockIdentifier) {
    return this.channel.callContract(call, blockIdentifier);
  }

  public async estimateMessageFee<V extends SupportedRpcVersion = SupportedRpcVersion>(
    message: RPCSPEC09.L1Message,
    blockIdentifier?: BlockIdentifier
  ): Promise<
    V extends SupportedRpcVersion0_10 ? RPCSPEC0105.FEE_ESTIMATE : RPCSPEC09.MESSAGE_FEE_ESTIMATE
  >;
  public async estimateMessageFee(
    message: RPCSPEC09.L1Message,
    blockIdentifier?: BlockIdentifier
  ): Promise<RPCSPEC0105.FEE_ESTIMATE | RPCSPEC09.MESSAGE_FEE_ESTIMATE>;
  public async estimateMessageFee(
    message: RPCSPEC09.L1Message, // same as spec08.L1Message
    blockIdentifier?: BlockIdentifier
  ): Promise<RPCSPEC0105.FEE_ESTIMATE | RPCSPEC09.MESSAGE_FEE_ESTIMATE> {
    return this.channel.estimateMessageFee(message, blockIdentifier);
  }

  public async getSyncingStats() {
    return this.channel.getSyncingStats();
  }

  public async getEvents<V extends SupportedRpcVersion = SupportedRpcVersion>(
    eventFilter: V extends SupportedRpcVersion0_10 ? RPCSPEC0105.EventFilter : RPCSPEC09.EventFilter
  ): Promise<V extends SupportedRpcVersion0_10 ? RPCSPEC0105.EVENTS_CHUNK : RPCSPEC09.EVENTS_CHUNK>;
  public async getEvents(
    eventFilter: RPCSPEC0105.EventFilter | RPCSPEC09.EventFilter
  ): Promise<RPCSPEC0105.EVENTS_CHUNK | RPCSPEC09.EVENTS_CHUNK>;
  public async getEvents(
    eventFilter: RPCSPEC0105.EventFilter | RPCSPEC09.EventFilter
  ): Promise<RPCSPEC0105.EVENTS_CHUNK | RPCSPEC09.EVENTS_CHUNK> {
    if (this.channel instanceof RPC0102.RpcChannel) {
      return this.channel.getEvents(eventFilter as RPCSPEC0105.EventFilter);
    }
    if (this.channel instanceof RPC09.RpcChannel) {
      return this.channel.getEvents(eventFilter as RPCSPEC09.EventFilter);
    }
    throw new Error('Unsupported channel type');
  }

  public async verifyMessageInStarknet(
    message: BigNumberish | TypedData,
    signature: Signature,
    accountAddress: BigNumberish,
    signatureVerificationFunctionName?: string,
    signatureVerificationResponse?: { okResponse: string[]; nokResponse: string[]; error: string[] }
  ): Promise<boolean> {
    return verifyMessageInStarknet(
      this,
      message,
      signature,
      accountAddress,
      signatureVerificationFunctionName,
      signatureVerificationResponse
    );
  }

  public async isClassDeclared(
    contractClassIdentifier: ContractClassIdentifier,
    blockIdentifier?: BlockIdentifier
  ) {
    let classHash: string;
    if (!contractClassIdentifier.classHash && 'contract' in contractClassIdentifier) {
      const hashes = extractContractHashes(
        contractClassIdentifier,
        await this.channel.getStarknetVersion()
      );
      classHash = hashes.classHash;
    } else if (contractClassIdentifier.classHash) {
      classHash = contractClassIdentifier.classHash;
    } else {
      throw Error('contractClassIdentifier type not satisfied');
    }

    try {
      const result = await this.getClass(classHash, blockIdentifier);
      return result instanceof Object;
    } catch (error) {
      if (error instanceof LibraryError) {
        return false;
      }
      throw error;
    }
  }

  public async prepareInvocations(invocations: Invocations) {
    const bulk: Invocations = [];
    // Build new ordered array
    // eslint-disable-next-line no-restricted-syntax
    for (const invocation of invocations) {
      if (invocation.type === ETransactionType.DECLARE) {
        // Test if already declared
        // eslint-disable-next-line no-await-in-loop
        const isDeclared = await this.isClassDeclared(
          'payload' in invocation ? invocation.payload : invocation
        );
        if (!isDeclared) {
          bulk.unshift(invocation);
        }
      } else {
        bulk.push(invocation);
      }
    }
    return bulk;
  }

  public async getL1MessagesStatus<V extends SupportedRpcVersion = SupportedRpcVersion>(
    transactionHash: BigNumberish
  ): Promise<
    V extends SupportedRpcVersion0_10
      ? RPC.RPCSPEC0105.L1L2MessagesStatus
      : RPC.RPCSPEC09.L1L2MessagesStatus
  >;
  public async getL1MessagesStatus(
    transactionHash: BigNumberish
  ): Promise<RPC.RPCSPEC0105.L1L2MessagesStatus | RPC.RPCSPEC09.L1L2MessagesStatus>;
  public async getL1MessagesStatus(
    transactionHash: BigNumberish
  ): Promise<RPC.RPCSPEC0105.L1L2MessagesStatus | RPC.RPCSPEC09.L1L2MessagesStatus> {
    return this.channel.getMessagesStatus(transactionHash);
  }

  public async getStorageProof(
    classHashes: BigNumberish[],
    contractAddresses: BigNumberish[],
    contractsStorageKeys: RPC.CONTRACT_STORAGE_KEYS[],
    blockIdentifier?: BlockIdentifier
  ): Promise<RPC.StorageProof> {
    return this.channel.getStorageProof(
      classHashes,
      contractAddresses,
      contractsStorageKeys,
      blockIdentifier
    );
  }

  public async getCompiledCasm(classHash: BigNumberish): Promise<RPC.CASM_COMPILED_CONTRACT_CLASS> {
    return this.channel.getCompiledCasm(classHash);
  }

  public async getEstimateTip(
    blockIdentifier?: BlockIdentifier,
    options: TipAnalysisOptions = {}
  ): Promise<TipEstimate> {
    return getTipStatsFromBlocks(this, blockIdentifier, options);
  }
}
