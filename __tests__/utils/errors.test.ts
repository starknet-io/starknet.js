import { RPC, RpcError } from '../../src';

describe('Error utility tests', () => {
  test('RpcError', () => {
    const baseError: RPC.RPCSPEC0105.UNEXPECTED_ERROR = {
      code: 63,
      message: 'An unexpected error occurred',
      data: 'data',
    };
    const method = 'GET';
    const error = new RpcError(baseError, method, method);

    expect(error.baseError).toBe(baseError);
    expect(error.message).toMatch(/^RPC: \S+ with params \S+/);
    expect(error.code).toEqual(baseError.code);
    expect(error.request.method).toEqual(method);
    expect(error.request.params).toEqual(method);

    expect(error.isType('BLOCK_NOT_FOUND')).toBe(false);
    expect(error.isType('UNEXPECTED_ERROR')).toBe(true);
  });

  test('RpcError recognizes INVALID_PROOF', () => {
    // An invoke transaction with a bad `proof` field is refused with code 69 (RPC spec 0.10.5).
    const baseError: RPC.RPCSPEC0105.INVALID_PROOF = {
      code: 69,
      message: 'The proof field in the invoke v3 transaction is invalid',
    };
    const error = new RpcError(baseError, 'starknet_addInvokeTransaction', {});

    expect(error.isType('INVALID_PROOF')).toBe(true);
    expect(error.isType('UNEXPECTED_ERROR')).toBe(false);
  });
});
