import { Token, TokenCategory, TokenPriceUpdate, TokensResponse, ChainType } from "./tokenUtils";

const TOKENS_PER_PAGE = 20;
const CHAINS: ChainType[] = ["SOL", "ETH", "BASE", "ARB", "MATIC"];

function randomChoice<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
}

function randomFloat(min: number, max: number): number {
    return Math.random() * (max - min) + min;
}

function randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

function generatePriceHistory(startPrice: number, points: number = 50): number[] {
    const history: number[] = [startPrice];
    let currentPrice = startPrice;
    for (let i = 1; i < points; i++) {
        const change = randomFloat(-5, 5);
        currentPrice = currentPrice * (1 + change / 100);
        history.push(currentPrice);
    }
    return history.reverse();
}

export const generateMockToken = (id: string, category: TokenCategory = "new"): Token => {
    const price = randomFloat(0.000001, 100);
    const now = new Date();

    return {
        id,
        name: `Token ${id.substring(0, 4)}`,
        symbol: `TKN${id.substring(0, 3).toUpperCase()}`,
        logoUrl: '/token-placeholder.png',

        price,
        priceChange24h: randomFloat(-20, 50),
        priceChange1h: randomFloat(-5, 10),
        priceChange5m: randomFloat(-2, 5),
        priceHistory: generatePriceHistory(price, 50),

        volume24h: randomFloat(10000, 5000000),
        volumeChange24h: randomFloat(-10, 30),
        liquidity: randomFloat(50000, 2000000),
        liquidityChange24h: randomFloat(-5, 10),

        marketCap: randomFloat(100000, 100000000),
        fdv: randomFloat(120000, 150000000),

        holders: randomInt(50, 50000),
        transactions24h: randomInt(100, 10000),
        buys24h: randomInt(50, 5000),
        sells24h: randomInt(50, 5000),

        chain: randomChoice(CHAINS),
        contractAddress: `0x${Math.random().toString(16).substring(2, 42)}`,

        createdAt: new Date(now.getTime() - randomInt(0, 7 * 24 * 60 * 60 * 1000)).toISOString(),
        lastUpdated: now.toISOString(),

        category,
        migrationProgress: category === "final" ? randomFloat(80, 99) : undefined,

        isVerified: Math.random() > 0.7,
        isTrending: Math.random() > 0.8,
        riskScore: randomInt(1, 10),
    };
};

const CACHED_TOKENS = new Map<string, Token[]>();

export const fetchMockTokens = async (
    category: TokenCategory,
    page: number = 1
): Promise<TokensResponse> => {
    await new Promise((resolve) => setTimeout(resolve, 800));

    const cacheKey = `${category}-${page}`;
    if (!CACHED_TOKENS.has(cacheKey)) {
        const tokens = Array.from({ length: TOKENS_PER_PAGE }).map((_, i) =>
            generateMockToken(`${category}-${page}-${i}`, category)
        );
        CACHED_TOKENS.set(cacheKey, tokens);
    }

    const data = CACHED_TOKENS.get(cacheKey)!;

    return {
        success: true,
        type: category,
        count: 100,
        data,
        timestamp: new Date().toISOString(),
        metadata: {
            page,
            limit: TOKENS_PER_PAGE,
            hasMore: page < 5,
        }
    };
};

type Listener = (update: TokenPriceUpdate) => void;

class MockWebSocketService {
    private listeners: Listener[] = [];
    private intervalId: NodeJS.Timeout | null = null;
    private isConnected = false;

    connect() {
        if (this.isConnected) return;
        this.isConnected = true;
        console.log("Mock WebSocket Connected");

        this.intervalId = setInterval(() => {
            this.emitRandomUpdates();
        }, 2000);
    }

    disconnect() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
        this.isConnected = false;
        console.log("Mock WebSocket Disconnected");
    }

    subscribe(callback: Listener) {
        this.listeners.push(callback);
        return () => {
            this.listeners = this.listeners.filter(l => l !== callback);
        };
    }

    private emitRandomUpdates() {
        const allKeys = Array.from(CACHED_TOKENS.keys());
        if (allKeys.length === 0) return;

        const randomKey = randomChoice(allKeys);
        const tokens = CACHED_TOKENS.get(randomKey)!;

        const updateCount = randomInt(3, 5);
        for (let i = 0; i < updateCount; i++) {
            const token = randomChoice(tokens);
            if (!token) continue;

            const changePercent = randomFloat(-5, 5);
            const newPrice = token.price * (1 + changePercent / 100);

            const update: TokenPriceUpdate = {
                id: token.id,
                price: newPrice,
                priceChange5m: changePercent,
                lastUpdated: new Date().toISOString()
            };

            this.listeners.forEach(l => l(update));
        }
    }
}

export const socketService = new MockWebSocketService();

export const getTokenById = async (id: string): Promise<Token | undefined> => {
    await new Promise(r => setTimeout(r, 200));
    for (const tokens of CACHED_TOKENS.values()) {
        const found = tokens.find(t => t.id === id);
        if (found) return found;
    }
    return generateMockToken(id, "new");
};

