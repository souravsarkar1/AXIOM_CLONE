export type TokenCategory = "new" | "final" | "migrated";
export type ChainType = "SOL" | "ETH" | "BASE" | "ARB" | "MATIC";
export type SortDirection = "asc" | "desc";
export type SortableColumn =
    | "price"
    | "priceChange24h"
    | "volume24h"
    | "liquidity"
    | "marketCap"
    | "holders"
    | "createdAt";

export interface Token {
    id: string;
    name: string;
    symbol: string;
    logoUrl: string;

    price: number;
    priceChange24h: number;
    priceChange1h: number;
    priceChange5m: number;
    priceHistory: number[];

    volume24h: number;
    volumeChange24h: number;
    liquidity: number;
    liquidityChange24h: number;
    marketCap: number;
    fdv: number;

    holders: number;
    transactions24h: number;
    buys24h: number;
    sells24h: number;
    chain: ChainType;
    contractAddress: string;

    createdAt: string;
    lastUpdated: string;

    category: TokenCategory;
    migrationProgress?: number;
    migrationDate?: string;
    isVerified: boolean;
    isTrending: boolean;
    riskScore: number;
}

export interface TokenPriceUpdate {
    id: string;
    price: number;
    priceChange5m: number;
    lastUpdated: string;
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    timestamp: string;
}

export interface PaginationMeta {
    page: number;
    limit: number;
    hasMore: boolean;
}

export interface TokensResponse {
    success: boolean;
    type: TokenCategory;
    count: number;
    data: Token[];
    timestamp: string;
    metadata: PaginationMeta;
}

export interface PriceUpdatesResponse {
    success: boolean;
    count: number;
    data: TokenPriceUpdate[];
    timestamp: string;
}

export interface SortState {
    column: SortableColumn | null;
    direction: SortDirection;
}
export interface FilterState {
    chains: ChainType[];
    verifiedOnly: boolean;
    minPrice: number | null;
    maxPrice: number | null;
    minVolume: number | null;
}