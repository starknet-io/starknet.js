import * as starknet from 'starknet';
import { parseSlhDsaOptions, type SlhDsaAccountType, type SlhDsaOptions } from './accountType';
import { bytesToFelts, hashToBytes, SECRET_KEY_LENGTH, toBytes } from './encoding';
import { getEngine } from './engine';
import { checkedPublicKey } from './keys';
import { ownershipAcceptanceHash } from './ownership';

/**
 * Throws a clear error unless the transaction is V3: the hash functions of starknet.js compute V3
 * hashes only.
 * @param {InvocationsDetailsWithNonce} details the details of the transaction
 * @throws {Error} when the version is not V3
 * @example
 * ```typescript
 * assertV3({ nonce: 1, version: '0x3' });
 * // passes
 * assertV3({ nonce: 1, version: '0x1' });
 * // throws Error("SLH-DSA: only V3 transactions are supported")
 * ```
 */
function assertV3(details: starknet.InvocationsDetailsWithNonce): void {
  if (!starknet.isV3Tx(details)) throw new Error('SLH-DSA: only V3 transactions are supported');
}

/**
 * Signer for the SLH-DSA accounts (post-quantum signature, based on hash functions only), in pure
 * TypeScript.
 *
 * The `accountType` option is required: it fixes the hash function, and a key belongs to one type
 * (see `SlhDsaAccountType`).
 * - `'blake2s'`: the account `SlhDsaBlake2sAccountUpgradeable`. SLH-DSA-128s, built as the SHA2
 *   instantiation of FIPS 205 (category 1), with BLAKE2s in place of SHA-256 and the full 32-byte
 *   ADRS. It does not conform to FIPS 205. A signature is 491 felts. Each signature uses a new random
 *   value, as FIPS 205 recommends.
 * - `'blake2s-tagged'`: the account `SlhBlake2s128sAccountUpgradeable`. SLH-DSA-128s, built as the
 *   SHAKE instantiation of FIPS 205 (category 1), with a tagged BLAKE2s-256 for each hash function
 *   and a 20-byte ADRS. It does not conform to FIPS 205. A signature is 491 felts. The messages are
 *   signed with the context `STARKNET/ACCOUNT-SIGNATURE/v0`, and signing is deterministic: the same
 *   key and hash always give the same signature. A key of another signer of this scheme, kept as a
 *   48-byte seed (SK.seed, SK.prf, PK.seed), gives the secret key: the seed, then PK.root (the last
 *   16 bytes of its public key).
 *
 * Signing is slow: several seconds per signature in JavaScript (about 10 s with `'blake2s'`, on an
 * Intel Core i5-10300H with Node.js 26), and it blocks the thread. In a browser, sign in a Web
 * Worker.
 *
 * Fees: the on-chain verification costs much more L2 gas than an ECDSA one. By default, the fee
 * estimates of `Account` skip the validation of the signature (`skipValidate: true`), so they leave
 * out this cost. Pass `{ skipValidate: false }` to `execute` and `declare` (each transaction is then
 * signed twice: for the estimate, then for the sending), or give the `resourceBounds` yourself.
 *
 * Status:
 * - The account contracts are not audited.
 * - The SLH-DSA code is a copy of `@noble/post-quantum` 0.7.1, with the BLAKE2s variant added to it.
 *   The hash functions of `'blake2s-tagged'` are written in starknet.js (`taggedBlake2s.ts`).
 * - Only V3 transactions are supported.
 */
export class SlhDsaSigner implements starknet.SignerInterface {
  readonly #secretKey: Uint8Array;

  readonly #publicKey: Uint8Array;

  readonly #packedPublicKey: string[];

  readonly #accountType: SlhDsaAccountType;

  /**
   * Builds a signer from a secret key. The key is checked against the account type (about 1 s),
   * then copied: the signer keeps its own copy, in a private field.
   * @param {Uint8Array | string} secretKey the secret key, 64 bytes, as a Uint8Array or a hex string.
   * Prefer a Uint8Array: a string cannot be wiped from memory.
   * @param {SlhDsaOptions} options `accountType`: the type of the account that checks the
   * signatures. Required
   * @throws {Error} when the options are invalid, or the secret key has a wrong length or does not
   * match the account type
   * @example
   * ```typescript
   * const options = { accountType: 'blake2s' } as const;
   * const { secretKey } = slhDsa.generateKeyPair(options);
   * const mySigner = new SlhDsaSigner(secretKey, options);
   * new SlhDsaSigner(secretKey);
   * // throws Error('SLH-DSA: options with an accountType are required')
   * ```
   */
  constructor(secretKey: Uint8Array | string, options: SlhDsaOptions) {
    const accountType = parseSlhDsaOptions(options); // read before the key is copied
    const bytes = toBytes(secretKey, SECRET_KEY_LENGTH, 'secret key');
    let publicKey: Uint8Array;
    try {
      publicKey = checkedPublicKey(bytes, accountType);
    } catch (error) {
      bytes.fill(0); // the copy of a refused key is not kept
      throw error;
    }
    this.#accountType = accountType;
    this.#secretKey = bytes;
    this.#publicKey = publicKey;
    this.#packedPublicKey = bytesToFelts(publicKey);
  }

  /**
   * The public key (32 bytes: PK.seed, then PK.root), as a hex string.
   * @returns {Promise<string>} the public key: 0x, then 64 hex digits
   * @example
   * ```typescript
   * const result = await mySigner.getPubKey();
   * // result = '0x…' (66 characters)
   * ```
   */
  public async getPubKey(): Promise<string> {
    return starknet.encode.addHexPrefix(starknet.encode.buf2hex(this.#publicKey));
  }

  /**
   * The 2 felts of the public key, in the form the account stores it: PK.seed, then PK.root. The
   * constructor calldata of the account is `2`, then these 2 felts.
   * @returns {string[]} the 2 felts, as hex strings (a new array at each call)
   * @example
   * ```typescript
   * const result = mySigner.getPackedPublicKey();
   * // result = ['0x…', '0x…']
   * const constructorCalldata = CallData.compile({ public_key: result });
   * // constructorCalldata = ['2', '0x…', '0x…']
   * ```
   */
  public getPackedPublicKey(): string[] {
    return [...this.#packedPublicKey];
  }

  /**
   * Signs a SNIP-12 message (TypedData) for off-chain use. Takes about 10 s.
   * @param {TypedData} typedData the message to sign
   * @param {string} accountAddress address of the account that signs the message
   * @returns {Promise<Signature>} the signature: 491 felts, as hex strings
   * @example
   * ```typescript
   * const result = await mySigner.signMessage(myTypedData, accountAddress);
   * // result = ['0x…', …] (491 felts)
   * ```
   */
  public async signMessage(
    typedData: starknet.TypedData,
    accountAddress: string
  ): Promise<starknet.Signature> {
    return this.signRaw(starknet.typedData.getMessageHash(typedData, accountAddress));
  }

  /**
   * Signs an INVOKE transaction (V3 only). Takes about 10 s.
   * @param {Call[]} transactions the calls of the transaction
   * @param {InvocationsSignerDetails} details the details needed to hash the transaction
   * @returns {Promise<Signature>} the signature: 491 felts, as hex strings
   * @throws {Error} when the transaction is not V3
   * @example
   * ```typescript
   * const calls: Call[] = [
   *   {
   *     contractAddress: '0x4718f5a0fc34cc1af16a1cdee98ffb20c31f5cd61d6ab07201858f4287c938d',
   *     entrypoint: 'transfer',
   *     calldata: ['0x123', '1000', '0'],
   *   },
   * ];
   * const details: InvocationsSignerDetails = {
   *   walletAddress: accountAddress,
   *   chainId: constants.StarknetChainId.SN_SEPOLIA,
   *   cairoVersion: '1',
   *   version: '0x3',
   *   nonce: 1,
   *   resourceBounds: {
   *     l1_gas: { max_amount: 0n, max_price_per_unit: 50000000000000n },
   *     l2_gas: { max_amount: 120000000n, max_price_per_unit: 20000000000n },
   *     l1_data_gas: { max_amount: 1000n, max_price_per_unit: 100000n },
   *   },
   *   tip: 0,
   *   paymasterData: [],
   *   accountDeploymentData: [],
   *   nonceDataAvailabilityMode: RPC.EDataAvailabilityMode.L1,
   *   feeDataAvailabilityMode: RPC.EDataAvailabilityMode.L1,
   * };
   * const result = await mySigner.signTransaction(calls, details);
   * // result = ['0x…', …] (491 felts)
   * ```
   */
  public async signTransaction(
    transactions: starknet.Call[],
    details: starknet.InvocationsSignerDetails
  ): Promise<starknet.Signature> {
    assertV3(details);
    const compiledCalldata = starknet.transaction.getExecuteCalldata(
      transactions,
      details.cairoVersion
    );
    const msgHash = starknet.hash.calculateInvokeTransactionHash({
      ...details,
      senderAddress: details.walletAddress,
      compiledCalldata,
      version: details.version,
      nonceDataAvailabilityMode: starknet.stark.intDAM(details.nonceDataAvailabilityMode),
      feeDataAvailabilityMode: starknet.stark.intDAM(details.feeDataAvailabilityMode),
    });
    return this.signRaw(msgHash);
  }

  /**
   * Signs the DEPLOY_ACCOUNT transaction of a SLH-DSA account (V3 only). Takes about 10 s.
   * @param {DeployAccountSignerDetails} details the details needed to hash the transaction
   * @returns {Promise<Signature>} the signature: 491 felts, as hex strings
   * @throws {Error} when the transaction is not V3
   * @example
   * ```typescript
   * const classHash = '0x07447ab103ca93652ba42729ff22f60f68784a7b57ac4383b71be5a159b3bd9';
   * const constructorCalldata = CallData.compile({ public_key: mySigner.getPackedPublicKey() });
   * const salt = stark.randomAddress();
   * const details: DeployAccountSignerDetails = {
   *   classHash,
   *   constructorCalldata,
   *   addressSalt: salt,
   *   contractAddress: hash.calculateContractAddressFromHash(salt, classHash, constructorCalldata, 0),
   *   chainId: constants.StarknetChainId.SN_SEPOLIA,
   *   version: '0x3',
   *   nonce: 0,
   *   resourceBounds: {
   *     l1_gas: { max_amount: 0n, max_price_per_unit: 50000000000000n },
   *     l2_gas: { max_amount: 120000000n, max_price_per_unit: 20000000000n },
   *     l1_data_gas: { max_amount: 1000n, max_price_per_unit: 100000n },
   *   },
   *   tip: 0,
   *   paymasterData: [],
   *   accountDeploymentData: [],
   *   nonceDataAvailabilityMode: RPC.EDataAvailabilityMode.L1,
   *   feeDataAvailabilityMode: RPC.EDataAvailabilityMode.L1,
   * };
   * const result = await mySigner.signDeployAccountTransaction(details);
   * // result = ['0x…', …] (491 felts)
   * ```
   */
  public async signDeployAccountTransaction(
    details: starknet.DeployAccountSignerDetails
  ): Promise<starknet.Signature> {
    assertV3(details);
    const compiledConstructorCalldata = starknet.CallData.compile(details.constructorCalldata);
    const msgHash = starknet.hash.calculateDeployAccountTransactionHash({
      ...details,
      salt: details.addressSalt,
      compiledConstructorCalldata,
      version: details.version,
      nonceDataAvailabilityMode: starknet.stark.intDAM(details.nonceDataAvailabilityMode),
      feeDataAvailabilityMode: starknet.stark.intDAM(details.feeDataAvailabilityMode),
    });
    return this.signRaw(msgHash);
  }

  /**
   * Signs a DECLARE transaction (V3 only). Takes about 10 s.
   * @param {DeclareSignerDetails} details the details needed to hash the transaction
   * @returns {Promise<Signature>} the signature: 491 felts, as hex strings
   * @throws {Error} when the transaction is not V3
   * @example
   * ```typescript
   * const details: DeclareSignerDetails = {
   *   senderAddress: accountAddress,
   *   classHash: '0x07447ab103ca93652ba42729ff22f60f68784a7b57ac4383b71be5a159b3bd9',
   *   compiledClassHash: '0x55bc1b837bfabfabb1907aed7ccd2688ecb1eda89ec6cf10fd6999799468359',
   *   chainId: constants.StarknetChainId.SN_SEPOLIA,
   *   version: '0x3',
   *   nonce: 2,
   *   resourceBounds: {
   *     l1_gas: { max_amount: 0n, max_price_per_unit: 50000000000000n },
   *     l2_gas: { max_amount: 900000000n, max_price_per_unit: 20000000000n },
   *     l1_data_gas: { max_amount: 1000n, max_price_per_unit: 100000n },
   *   },
   *   tip: 0,
   *   paymasterData: [],
   *   accountDeploymentData: [],
   *   nonceDataAvailabilityMode: RPC.EDataAvailabilityMode.L1,
   *   feeDataAvailabilityMode: RPC.EDataAvailabilityMode.L1,
   * };
   * const result = await mySigner.signDeclareTransaction(details);
   * // result = ['0x…', …] (491 felts)
   * ```
   */
  public async signDeclareTransaction(
    details: starknet.DeclareSignerDetails
  ): Promise<starknet.Signature> {
    assertV3(details);
    const msgHash = starknet.hash.calculateDeclareTransactionHash({
      ...details,
      version: details.version,
      nonceDataAvailabilityMode: starknet.stark.intDAM(details.nonceDataAvailabilityMode),
      feeDataAvailabilityMode: starknet.stark.intDAM(details.feeDataAvailabilityMode),
    });
    return this.signRaw(msgHash);
  }

  /**
   * Signs the acceptance of a key change of the SLH-DSA account. Takes about 10 s.
   *
   * The account changes its key when it calls its own `set_public_key(new_public_key, signature)`:
   * the current key signs that transaction, as any other, and the new key must sign an acceptance.
   * Call this method on the signer of the new key, with the key that the account holds now. The
   * signed hash is Poseidon('StarkNet Message', 'accept_ownership', account address,
   * Poseidon(current key)). It holds no chain id, nonce or expiry: an acceptance is not single-use,
   * and the current key must still sign each key change.
   * @param {BigNumberish} accountAddress the address of the account
   * @param {BigNumberish[]} currentPublicKey the 2 felts of the key that the account holds now
   * (`getPackedPublicKey()` of its current signer), or none for a first migration from a Stark
   * account
   * @returns {Promise<string[]>} the acceptance: 491 felts, as hex strings
   * @throws {Error} when the current key has neither 2 felts nor none, or a value is not a felt252.
   * Also when a subclass makes `signRaw` return something else than an array of felts
   * @example
   * ```typescript
   * const options = { accountType: 'blake2s' } as const;
   * const newSigner = new SlhDsaSigner(newSecretKey, options);
   * const acceptance = await newSigner.signOwnershipAcceptance(
   *   slhDsaAccount.address,
   *   currentSigner.getPackedPublicKey()
   * );
   * const { transaction_hash } = await slhDsaAccount.execute(
   *   {
   *     contractAddress: slhDsaAccount.address,
   *     entrypoint: 'set_public_key',
   *     calldata: CallData.compile({
   *       new_public_key: newSigner.getPackedPublicKey(),
   *       signature: acceptance,
   *     }),
   *   },
   *   { skipValidate: false }
   * );
   * await myProvider.waitForTransaction(transaction_hash);
   * // From now on, the account checks the signatures of newSigner.
   * ```
   */
  public async signOwnershipAcceptance(
    accountAddress: starknet.BigNumberish,
    currentPublicKey: readonly starknet.BigNumberish[]
  ): Promise<string[]> {
    const signature = await this.signRaw(ownershipAcceptanceHash(accountAddress, currentPublicKey));
    if (!Array.isArray(signature)) {
      throw new Error('SLH-DSA: signRaw must return an array of felts');
    }
    return signature;
  }

  /**
   * Signs a hash: the last step of all the methods above. The hash is signed as 32 big-endian bytes;
   * each 16 bytes of the signature become one felt. It stays protected, so that no public method
   * signs an arbitrary hash. A subclass can override it, as for every starknet.js signer.
   * @param {string} msgHash the hash to sign, a felt252
   * @returns {Promise<Signature>} the signature: 491 felts, as hex strings
   * @example
   * ```typescript
   * class LoggedSlhDsaSigner extends SlhDsaSigner {
   *   protected async signRaw(msgHash: string): Promise<Signature> {
   *     console.log('SLH-DSA signs', msgHash);
   *     return super.signRaw(msgHash);
   *   }
   * }
   * const mySigner = new LoggedSlhDsaSigner(secretKey, { accountType: 'blake2s' });
   * const result = await mySigner.signMessage(myTypedData, accountAddress);
   * // logs the hash of the message; result = ['0x…', …] (491 felts)
   * ```
   */
  protected async signRaw(msgHash: string): Promise<starknet.Signature> {
    const message = hashToBytes(starknet.num.toBigInt(msgHash));
    const signature = getEngine(this.#accountType).sign(message, this.#secretKey);
    return bytesToFelts(signature);
  }
}
