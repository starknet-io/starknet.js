import fetch from '../../src/utils/connect/fetch';
import { BatchClient } from '../../src/utils/batch';
import { createBlockForDevnet, createTestProvider, getTestProvider } from '../config';
import { RPC } from '../../src/types';
import { RpcChannel } from '../../src/channel';
import { RpcError } from '../../src/utils/errors';

describe('BatchClient', () => {
  const provider = getTestProvider();

  let batchClient: BatchClient<RPC.Methods>;

  beforeEach(() => {
    batchClient = new BatchClient<RPC.Methods>({
      nodeUrl: provider.channel.nodeUrl,
      headers: provider.channel.headers,
      interval: 0,
      baseFetch: fetch,
      rpcMethods: {} as RPC.Methods, // Type information only, not used at runtime
    });
  });

  describe('should batch two requests RPC', () => {
    test('should batch two requests', async () => {
      await createBlockForDevnet();

      const fetchSpy = jest.spyOn(batchClient as any, 'sendBatch');

      const [blockNumber, blockWithReceipts] = await Promise.all([
        batchClient.fetch('starknet_blockNumber'),
        batchClient.fetch('starknet_getBlockWithReceipts', { block_id: 'latest' }),
      ]);

      expect(typeof blockNumber.result).toBe('number');
      expect(blockWithReceipts.result).toBeDefined();

      expect(fetchSpy).toHaveBeenCalledTimes(1);
      fetchSpy.mockRestore();
    });
  });

  test('batch request using Provider', async () => {
    const myBatchProvider = await createTestProvider({ batch: 0 });

    const sendBatchSpy = jest.spyOn((myBatchProvider.channel as any).batchClient, 'sendBatch');

    await Promise.all([
      myBatchProvider.getBlock(),
      myBatchProvider.getBlockLatestAccepted(),
      myBatchProvider.getBlockTransactionCount('latest'),
    ]);

    expect(sendBatchSpy).toHaveBeenCalledTimes(1);
  });

  test('sends the batch through an injected transport instead of baseFetch', async () => {
    const transportRequest = jest.fn(async (body: any) =>
      body.map((entry: any) => ({ jsonrpc: '2.0', id: entry.id, result: '0x1' }))
    );
    const baseFetch = jest.fn();

    const injected = new BatchClient<RPC.Methods>({
      nodeUrl: provider.channel.nodeUrl,
      headers: provider.channel.headers,
      interval: 0,
      baseFetch: baseFetch as any,
      transport: { request: transportRequest } as any,
      rpcMethods: {} as RPC.Methods,
    });

    const [first, second] = await Promise.all([
      injected.fetch('starknet_blockNumber'),
      injected.fetch('starknet_chainId'),
    ]);

    expect(baseFetch).not.toHaveBeenCalled();
    expect(transportRequest).toHaveBeenCalledTimes(1);
    expect(transportRequest.mock.calls[0][0]).toHaveLength(2);
    // Each caller gets its own reply back, matched on the id it was issued.
    expect(first.result).toBe('0x1');
    expect(second.result).toBe('0x1');
  });

  describe('when the batch fails', () => {
    const createMockedBatchClient = (request: jest.Mock) =>
      new BatchClient<RPC.Methods>({
        nodeUrl: provider.channel.nodeUrl,
        headers: provider.channel.headers,
        interval: 0,
        baseFetch: jest.fn() as any,
        transport: { request } as any,
        rpcMethods: {} as RPC.Methods,
      });

    test('hands a batch-level error reply to every caller', async () => {
      // A node that rejects the whole batch answers with a single error object.
      const reply = {
        jsonrpc: '2.0',
        id: null,
        error: { code: -32600, message: 'Batch too large' },
      };
      const client = createMockedBatchClient(jest.fn(async () => reply));

      const [first, second] = await Promise.all([
        client.fetch('starknet_blockNumber'),
        client.fetch('starknet_chainId'),
      ]);

      expect(first.error).toEqual(reply.error);
      expect(second.error).toEqual(reply.error);
    });

    test('the channel turns a batch-level error reply into an RpcError', async () => {
      const channel = new RpcChannel({ nodeUrl: provider.channel.nodeUrl, batch: 0 });
      jest.spyOn((channel as any).transport, 'request').mockResolvedValue({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32005, message: 'Rate limit exceeded' },
      });

      const failure = channel.getBlockNumber();
      await expect(failure).rejects.toThrow(RpcError);
      await expect(failure).rejects.toThrow('Rate limit exceeded');
    });

    test('forgets the batch once it has failed', async () => {
      const client = createMockedBatchClient(
        jest.fn().mockRejectedValue(new Error('network down'))
      );

      const results = await Promise.allSettled([
        client.fetch('starknet_blockNumber'),
        client.fetch('starknet_chainId'),
      ]);

      expect(results.map((r) => r.status)).toEqual(['rejected', 'rejected']);
      expect((client as any).batchPromises).toEqual({});
    });
  });
});
