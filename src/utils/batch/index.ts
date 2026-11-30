import { RpcProviderOptions } from '../../types';
import { JRPC } from '../../types/api';
import { HttpTransport, type RpcTransport } from '../../channel/transport';

export type BatchClientOptions<T extends { [key: string]: { params?: any; result?: any } }> = {
  nodeUrl: string;
  headers: object;
  interval: number;
  baseFetch: NonNullable<RpcProviderOptions['baseFetch']>;
  rpcMethods: T;
  /**
   * Carries the batch to the node. Defaults to an `HttpTransport` built from `nodeUrl`,
   * `headers` and `baseFetch`, which is what this client did on its own before the option
   * existed.
   */
  transport?: RpcTransport;
};

export class BatchClient<T extends { [key: string]: { params?: any; result?: any } }> {
  public nodeUrl: string;

  public headers: object;

  public interval: number;

  public requestId: number = 0;

  private pendingRequests: Record<string | number, JRPC.RequestBody> = {};

  private batchPromises: Record<string | number, Promise<JRPC.ResponseBody[]>> = {};

  private delayTimer?: NodeJS.Timeout;

  private delayPromise?: Promise<void>;

  private delayPromiseResolve?: () => void;

  private transport: RpcTransport;

  private rpcMethods: T;

  constructor(options: BatchClientOptions<T>) {
    this.nodeUrl = options.nodeUrl;
    this.headers = options.headers;
    this.interval = options.interval;
    this.transport =
      options.transport ??
      new HttpTransport({
        nodeUrl: options.nodeUrl,
        headers: options.headers,
        baseFetch: options.baseFetch,
      });
    this.rpcMethods = options.rpcMethods;
  }

  private async wait(): Promise<void> {
    // If the promise is not set, create a new one and store the resolve function
    if (!this.delayPromise || !this.delayPromiseResolve) {
      this.delayPromise = new Promise((resolve) => {
        this.delayPromiseResolve = resolve;
      });
    }

    if (this.delayTimer) {
      clearTimeout(this.delayTimer);
      this.delayTimer = undefined;
    }

    this.delayTimer = setTimeout(() => {
      if (this.delayPromiseResolve) {
        this.delayPromiseResolve();

        // Reset the promise and resolve function so that a new promise is created next time
        this.delayPromise = undefined;
        this.delayPromiseResolve = undefined;
      }
    }, this.interval);

    return this.delayPromise;
  }

  private addPendingRequest<M extends keyof T>(
    method: M,
    params?: T[M]['params'],
    id?: string | number
  ) {
    const request: JRPC.RequestBody = {
      id: id ?? `batched_${(this.requestId += 1)}`,
      jsonrpc: '2.0',
      method: (method as symbol).description || String(method),
      params: params ?? undefined,
    };

    this.pendingRequests[request.id] = request;

    return request.id;
  }

  private async sendBatch(requests: JRPC.RequestBody[]): Promise<JRPC.ResponseBody[]> {
    return this.transport.request(requests);
  }

  /**
   * Automatically batches and fetches JSON-RPC calls in a single request.
   * @param method Method to call
   * @param params Method parameters
   * @param id JSON-RPC Request ID
   * @returns JSON-RPC Response
   */
  public async fetch<
    M extends keyof T,
    TResponse extends JRPC.ResponseBody & {
      result?: T[M]['result'];
      error?: JRPC.Error;
    },
  >(method: M, params?: T[M]['params'], id?: string | number): Promise<TResponse> {
    const requestId = this.addPendingRequest(method, params, id);

    // Wait for the interval to pass before sending the batch
    await this.wait();

    // Get the pending requests and clear the object
    const requests = this.pendingRequests;
    this.pendingRequests = {};

    // If there is no promise for this batch, create one and send the batch
    if (!this.batchPromises[requestId]) {
      const promise = this.sendBatch(Object.values(requests));
      Object.keys(requests).forEach((key) => {
        this.batchPromises[key] = promise;
      });
    }

    let results: JRPC.ResponseBody[];
    try {
      results = await this.batchPromises[requestId];
    } finally {
      delete this.batchPromises[requestId];
    }

    // A node can reject the whole batch, for example when it is too large.
    // It then answers with a single error object instead of an array.
    // Every caller of the batch gets this error.
    if (!Array.isArray(results)) {
      const reply = results as { error?: JRPC.Error } | undefined;
      if (reply?.error) return reply as TResponse;
      throw new Error(`Unexpected reply to a batch request. Method: ${String(method)}`);
    }

    // Find this request in the results and return it
    const result = results.find((res: any) => res.id === requestId);
    if (!result)
      throw new Error(`Couldn't find the result for the request. Method: ${String(method)}`);

    return result as TResponse;
  }
}
