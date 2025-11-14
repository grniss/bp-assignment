import axios from 'axios';

import { BoardcastBody, RpcBroadcastResponse, RpcCheckResponse, SymbolPollingConfig, TxStatusEnum } from './types';

export class TransactionBroadcaster {
  rpcUrl: String;
  constructor(rpcUrl: string) {
    this.rpcUrl = rpcUrl;
  }
  public broadcast = async (body: BoardcastBody, callbackFunc: (txHash: string, status: string) => any): Promise<string> => {
    const resp = await axios.post<RpcBroadcastResponse>(`${this.rpcUrl}/broadcast`, {
      symbol: body.symbol,
      price: body.price.toString(),
      timestamp: body.timestamp.toString(),
    });
    const txHash = resp.data.tx_hash;
    this.polling(body.symbol, txHash, callbackFunc);
    return txHash;
  };

  private polling = async (symbol: string, txHash: string, callbackFunc: (txHash: string, status: string) => any) => {
    const sleep = (ms: number): Promise<void> => {
      return new Promise((resolve) => setTimeout(resolve, ms));
    };

    try {
      const symbolConfig = this.getSymbolPollingConfig(symbol);
      for (let i = 0; i < symbolConfig.limitPollCount; i += 1) {
        const resp = await axios.get<RpcCheckResponse>(`${this.rpcUrl}/check/${txHash}`);
        const status = resp.data.tx_status;
        if ([TxStatusEnum.CONFIRMED, TxStatusEnum.FAILED, TxStatusEnum.DNE].includes(status)) {
          callbackFunc(txHash, status);
          return;
        }
        await sleep(symbolConfig.interval);
      }
      callbackFunc(txHash, 'ERROR_POLLING_LIMIT_EXCEED');
    } catch (error) {
      // let assume the api server won't be failed
      callbackFunc(txHash, 'ERROR_POLLING_CONFIG_NOT_PROVIDED');
    }
  };

  private getSymbolPollingConfig = (symbol: string): SymbolPollingConfig => {
    // for instance, let use simple hardcode config, which these configs should be stored in database or provided by another individual service in the actual world
    const CHAIN_CONFIG = {
      ETH: {
        interval: 4000,
        limitPollCount: 150,
      },
      MATIC: {
        interval: 2000,
        limitPollCount: 300,
      },
      BNB: {
        interval: 3000,
        limitPollCount: 200,
      },
      AVAX: {
        interval: 2000,
        limitPollCount: 300,
      },
      FTM: {
        interval: 1000,
        limitPollCount: 600,
      },
      SOL: {
        interval: 500,
        limitPollCount: 1200,
      },
      BTC: {
        interval: 60000,
        limitPollCount: 10,
      },
      ADA: {
        interval: 20000,
        limitPollCount: 30,
      },
    };

    if (symbol in CHAIN_CONFIG) {
      return CHAIN_CONFIG[symbol];
    }

    throw Error(`Symbol polling configuration is not found: ${symbol}`);
  };
}
