import { NextResponse } from "next/server";

type TokenCategory = "new" | "final" | "migrated";
interface Token {
    id: string;
    name: string;
    symbol: string;
    price: number;
    priceChange24h: number;
    volume: number;
    liquidity: number;
    marketCap: number;
    createdAt: string;
}

function generateTokens(category: TokenCategory, count = 15): Token[] {
    return Array.from({ length: count }).map((_, i) => {
        const basePrice = Math.random() * 10 + 0.1;

        return {
            id: `${category}-${i}`,
            name: `${category.toUpperCase()} Token ${i + 1}`,
            symbol: `T${i + 1}`,
            price: Number(basePrice.toFixed(4)),
            priceChange24h: Number((Math.random() * 20 - 10).toFixed(2)),
            volume: Math.floor(Math.random() * 1_000_000),
            liquidity: Math.floor(Math.random() * 500_000),
            marketCap: Math.floor(Math.random() * 10_000_000),
            createdAt: new Date(
                Date.now() - Math.random() * 1000 * 60 * 60 * 24
            ).toISOString(),
        };
    });
}

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type") as TokenCategory;

    if (!type || !["new", "final", "migrated"].includes(type)) {
        return NextResponse.json(
            { error: "Invalid or missing token type" },
            { status: 400 }
        );
    }

    await new Promise((res) =>
        setTimeout(res, Math.random() * 500 + 300)
    );

    const data = generateTokens(type);

    return NextResponse.json({
        type,
        count: data.length,
        data,
    });
}
