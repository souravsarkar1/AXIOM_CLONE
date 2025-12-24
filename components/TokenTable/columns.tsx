"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Token } from "@/lib/tokenUtils";
import { ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { PriceCell } from "./PriceCell";
import { TokenGraph } from "@/components/TokenGraph";

export const columns: ColumnDef<Token>[] = [
    {
        accessorKey: "name",
        header: "Token",
        cell: ({ row }) => {
            const token = row.original;
            return (
                <div className="flex items-center gap-2">
                    <img
                        src={token.logoUrl}
                        alt={token.symbol}
                        className="h-8 w-8 rounded-full border border-zinc-800"
                    />
                    <div className="flex flex-col">
                        <span className="font-bold text-zinc-200">{token.symbol}</span>
                        <span className="text-xs text-zinc-500">{token.name}</span>
                    </div>
                </div>
            );
        },
    },
    {
        accessorKey: "price",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    className="p-0 hover:bg-transparent"
                >
                    Price
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            );
        },
        cell: ({ row }) => {
            const price = parseFloat(row.getValue("price"));
            return (
                <PriceCell
                    value={price}
                    format={(val) => val < 0.01
                        ? val.toExponential(4)
                        : new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(val)
                    }
                    className="font-mono text-zinc-300 w-fit"
                />
            );
        },
    },
    {
        accessorKey: "priceHistory",
        header: "Graph",
        cell: ({ row }) => {
            return (
                <div className="w-24 h-10">
                    <TokenGraph data={row.original.priceHistory || []} type="sparkline" height={40} />
                </div>
            );
        },
    },
    {
        accessorKey: "createdAt",
        header: "Age",
        cell: ({ row }) => {
            const created = new Date(row.getValue("createdAt"));
            const now = new Date();
            const diffMs = now.getTime() - created.getTime();
            const diffMins = Math.floor(diffMs / 60000);
            const diffHours = Math.floor(diffMins / 60);
            const diffDays = Math.floor(diffHours / 24);

            let ageText = "";
            if (diffDays > 0) ageText = `${diffDays}d`;
            else if (diffHours > 0) ageText = `${diffHours}h`;
            else ageText = `${diffMins}m`;

            return (
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <div className="text-zinc-400 cursor-help w-fit decoration-dotted decoration-zinc-600 underline-offset-2 hover:underline">{ageText}</div>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p className="font-mono">Created: {created.toLocaleString()}</p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            );
        },
    },
    {
        accessorKey: "transactions24h",
        header: "Txns",
        cell: ({ row }) => {
            return <div className="text-zinc-400">{row.getValue("transactions24h")}</div>;
        },
    },
    {
        accessorKey: "volume24h",
        header: "Volume",
        cell: ({ row }) => {
            const vol = row.getValue("volume24h") as number;
            return <div className="text-zinc-300">${(vol / 1000).toFixed(1)}K</div>;
        },
    },
    {
        accessorKey: "holders",
        header: "Makers",
        cell: ({ row }) => {
            return <div className="text-zinc-400">{row.getValue("holders")}</div>;
        },
    },
    {
        accessorKey: "priceChange5m",
        header: "5m",
        cell: ({ row }) => {
            const val = row.getValue("priceChange5m") as number;
            return <PriceCell value={val} isPercent className="font-medium" />;
        },
    },
    {
        accessorKey: "priceChange1h",
        header: "1h",
        cell: ({ row }) => {
            const val = row.getValue("priceChange1h") as number;
            return <PriceCell value={val} isPercent className="font-medium" />;
        },
    },
    {
        accessorKey: "priceChange24h",
        header: "24h",
        cell: ({ row }) => {
            const val = row.original.priceChange24h;
            return <PriceCell value={val} isPercent className="font-medium" />;
        },
    },
    {
        accessorKey: "liquidity",
        header: "Liq",
        cell: ({ row }) => {
            const val = row.getValue("liquidity") as number;
            return <div className="text-zinc-300">${(val / 1000).toFixed(1)}K</div>;
        },
    },
    {
        accessorKey: "marketCap",
        header: "MC",
        cell: ({ row }) => {
            const val = row.getValue("marketCap") as number;
            return <div className="text-zinc-300 font-medium">${(val / 1000000).toFixed(1)}M</div>;
        },
    },
];
