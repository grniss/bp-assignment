export interface BoardcastBody {
    symbol: string
    price: bigint
    timestamp: bigint
}

export interface SymbolPollingConfig {
    interval: number
    limitPollCount: number
}


export interface RpcBroadcastResponse {
    tx_hash: string;
}

export enum TxStatusEnum {
    CONFIRMED = "CONFIRMED",
    FAILED = "FAILED",
    PENDING = "PENDING",
    DNE = "DNE"
}

export interface RpcCheckResponse {
    tx_status: TxStatusEnum;
}