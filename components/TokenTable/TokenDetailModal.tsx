"use client";

import React from "react";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { closeTokenModal } from "@/store/slices/uiSlice";
import { Modal } from "@/components/ui/modal";
import { getTokenById } from "@/lib/mockServices";
import { useQuery } from "@tanstack/react-query";
import { Loader2, Copy, ExternalLink, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

import { TokenGraph } from "@/components/TokenGraph";
import { toast } from "sonner";

export default function TokenDetailModal() {
    const dispatch = useAppDispatch();
    const { isTokenModalOpen, selectedTokenId } = useAppSelector((state) => state.ui);

    const { data: token, isLoading } = useQuery({
        queryKey: ["token", selectedTokenId],
        queryFn: () => selectedTokenId ? getTokenById(selectedTokenId) : Promise.resolve(null),
        enabled: !!selectedTokenId,
    });

    console.log(token, "lien 25");

    const handleClose = () => {
        dispatch(closeTokenModal());
    };

    if (!selectedTokenId) return null;


    const handleCopy = (data: string) => {
        navigator.clipboard.writeText(data);
        toast("Copied to clipboard", {
            duration: 2000,
        });
    };
    return (
        <Modal
            isOpen={isTokenModalOpen}
            onClose={handleClose}
            title={token ? `${token.name} (${token.symbol})` : "Token Details"}
            className="max-w-5xl"
        >
            {isLoading ? (
                <div className="flex h-64 items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-zinc-500" />
                </div>
            ) : token ? (
                <div className="flex flex-col gap-0">
                    {/* Top Row: Chart (Left) + Stats & Actions (Right) */}
                    <div className="flex flex-col lg:flex-row gap-6">

                        {/* LEFT COLUMN: Chart */}
                        <div className="flex-1 flex flex-col gap-2 min-h-[300px]">
                            {/* Price Header inside Chart Area */}
                            <div className="flex items-baseline justify-between px-1">
                                <div className="flex items-center gap-2">
                                    <span className="text-2xl font-mono font-bold text-white tracking-tight">
                                        ${token.price < 0.01 ? token.price.toExponential(4) : token.price.toFixed(4)}
                                    </span>
                                    <span className={`flex items-center text-sm font-medium ${token.priceChange24h >= 0 ? "text-green-400" : "text-red-400"}`}>
                                        {token.priceChange24h > 0 ? "+" : ""}{token.priceChange24h.toFixed(2)}%
                                    </span>
                                </div>
                                <span className="text-[10px] uppercase font-semibold text-zinc-600 tracking-wider">24h Price Action</span>
                            </div>

                            <div className="w-full flex-1 bg-zinc-950/50 rounded-lg border border-zinc-900 relative overflow-hidden">
                                <TokenGraph
                                    data={token.priceHistory || []}
                                    type="detail"
                                    height={280}
                                    color={token.priceChange24h >= 0 ? "#22c55e" : "#ef4444"}
                                />
                            </div>
                        </div>

                        {/* RIGHT COLUMN: Dense Info */}
                        <div className="w-full lg:w-80 flex flex-col gap-4">

                            {/* Identity */}
                            <div className="flex items-center gap-3 p-3 bg-zinc-900/30 rounded-lg border border-zinc-800/50">
                                <div className="relative shrink-0">
                                    <img
                                        src={token.logoUrl}
                                        alt={token.symbol}
                                        className="h-12 w-12 rounded-full border-2 border-zinc-800"
                                    />
                                    <div className="absolute -bottom-1 -right-1 bg-zinc-950 rounded-full p-0.5">
                                        <div className="bg-green-500 h-2.5 w-2.5 rounded-full border border-zinc-900 animate-pulse"></div>
                                    </div>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-bold text-white truncate">{token.name}</h3>
                                    <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                                        <span>{token.symbol}</span>
                                        <span className="text-zinc-600">•</span>
                                        <span className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300 text-[10px] font-medium uppercase tracking-wide">
                                            {token.chain}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Key Stats Grid - Compact */}
                            <div className="grid grid-cols-2 gap-2">
                                <div className="p-3 bg-zinc-900/40 rounded border border-zinc-800/50">
                                    <div className="text-[10px] uppercase text-zinc-500 font-semibold tracking-wider mb-0.5">Mkt Cap</div>
                                    <div className="text-sm font-bold text-zinc-200">
                                        ${(token.marketCap / 1000000).toFixed(2)}M
                                    </div>
                                </div>
                                <div className="p-3 bg-zinc-900/40 rounded border border-zinc-800/50">
                                    <div className="text-[10px] uppercase text-zinc-500 font-semibold tracking-wider mb-0.5">Liquidity</div>
                                    <div className="text-sm font-bold text-zinc-200">
                                        ${(token.liquidity / 1000).toFixed(1)}K
                                    </div>
                                </div>
                                <div className="p-3 bg-zinc-900/40 rounded border border-zinc-800/50">
                                    <div className="text-[10px] uppercase text-zinc-500 font-semibold tracking-wider mb-0.5">Vol (24h)</div>
                                    <div className="text-sm font-bold text-zinc-200">
                                        ${(token.volume24h / 1000).toFixed(1)}K
                                    </div>
                                </div>
                                <div className="p-3 bg-zinc-900/40 rounded border border-zinc-800/50">
                                    <div className="text-[10px] uppercase text-zinc-500 font-semibold tracking-wider mb-0.5">Holders</div>
                                    <div className="text-sm font-bold text-zinc-200">
                                        {token.holders.toLocaleString()}
                                    </div>
                                </div>
                            </div>

                            {/* CA */}
                            <div className="flex flex-col gap-1.5">
                                <span className="text-[10px] text-zinc-500 font-medium uppercase tracking-wider">Contract</span>
                                <div className="flex items-center gap-2 p-2 rounded bg-zinc-950 border border-zinc-900">
                                    <code className="text-xs text-zinc-400 flex-1 truncate font-mono">
                                        {token.contractAddress}
                                    </code>
                                    <button onClick={() => handleCopy(token.contractAddress)} className="text-zinc-500 hover:text-white transition-colors">
                                        <Copy className="h-3.5 w-3.5" />
                                    </button>
                                    <button className="text-zinc-500 hover:text-white transition-colors">
                                        <ExternalLink className="h-3.5 w-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="grid grid-cols-2 gap-2 mt-auto">
                                <Button className="h-10 text-sm font-bold bg-green-600 hover:bg-green-500 text-white shadow-lg shadow-green-900/20">
                                    Buy
                                </Button>
                                <Button variant="outline" className="h-10 text-sm font-bold border-red-900/40 text-red-500 hover:bg-red-950/30 hover:text-red-400">
                                    Sell
                                </Button>
                            </div>

                        </div>
                    </div>
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center text-zinc-500 py-20 gap-4">
                    <AlertTriangle className="h-10 w-10 opacity-20" />
                    <p className="text-sm">Failed to load token details.</p>
                </div>
            )}
        </Modal>
    );
}
