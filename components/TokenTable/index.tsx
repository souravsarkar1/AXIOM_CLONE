"use client";

import React from "react";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { setActiveTab, openTokenModal, TokenTab, setPriceFilter, toggleChainFilter } from "@/store/slices/uiSlice";
import { useTokenData } from "@/hooks/useTokenData";
import { DataTable } from "./DataTable";
import { columns } from "./columns";
import { Button } from "@/components/ui/button";
import { Loader2, Settings2 } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Skeleton } from "@/components/ui/skeleton";

export default function TokenTable() {
    const dispatch = useAppDispatch();
    const { activeTab, filters = { minPrice: "", maxPrice: "", chains: [] } } = useAppSelector((state) => state.ui);

    const { data: tokensResponse, isLoading } = useTokenData(activeTab as any);

    const filteredTokens = React.useMemo(() => {
        if (!tokensResponse?.data) return [];

        return tokensResponse.data.filter(token => {
            if (filters.chains.length > 0 && !filters.chains.includes(token.chain)) {
                return false;
            }
            const min = parseFloat(filters.minPrice);
            const max = parseFloat(filters.maxPrice);

            if (!isNaN(min) && token.price < min) return false;
            if (!isNaN(max) && token.price > max) return false;

            return true;
        });
    }, [tokensResponse, filters]);

    const isLoadingInitial = isLoading && (!tokensResponse?.data || tokensResponse.data.length === 0);

    const tabs: { id: TokenTab; label: string }[] = [
        { id: "new", label: "New Pairs" },
        { id: "final", label: "Final Stretch" },
        { id: "migrated", label: "Migrated" },
    ];

    return (
        <div className="w-full space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-1 p-1 bg-zinc-900/50 rounded-lg border border-zinc-800 backdrop-blur-sm">
                    {tabs.map((tab) => (
                        <Button
                            key={tab.id}
                            variant={activeTab === tab.id ? "default" : "ghost"}
                            size="sm"
                            onClick={() => dispatch(setActiveTab(tab.id))}
                            className={`
                    transition-all duration-300 h-8
                    ${activeTab === tab.id
                                    ? "bg-zinc-800 text-white shadow-sm"
                                    : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50"
                                }
            `}
                        >
                            {tab.label}
                        </Button>
                    ))}
                </div>

                <Popover>
                    <PopoverTrigger asChild>
                        <Button variant="outline" size="sm" className="h-9 border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:text-white hover:bg-zinc-800">
                            <Settings2 className="mr-2 h-4 w-4" />
                            Filters
                            {filters.chains.length < 5 && <span className="ml-1 flex h-2 w-2 rounded-full bg-blue-500" />}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-80 border-zinc-700 bg-zinc-900 p-4" align="end">
                        <div className="grid gap-4">
                            <div className="space-y-2">
                                <h4 className="font-medium text-white leading-none">Price Range</h4>
                                <div className="flex items-center gap-2">
                                    <div className="grid flex-1 gap-1">
                                        <label className="text-xs text-zinc-500">Min</label>
                                        <input
                                            className="w-full rounded border border-zinc-700 bg-zinc-950 px-2 py-1 text-sm text-white focus:border-zinc-500 focus:outline-none"
                                            placeholder="0"
                                            value={filters.minPrice}
                                            onChange={(e) => dispatch(setPriceFilter({ min: e.target.value, max: filters.maxPrice }))}
                                        />
                                    </div>
                                    <div className="grid flex-1 gap-1">
                                        <label className="text-xs text-zinc-500">Max</label>
                                        <input
                                            className="w-full rounded border border-zinc-700 bg-zinc-950 px-2 py-1 text-sm text-white focus:border-zinc-500 focus:outline-none"
                                            placeholder="∞"
                                            value={filters.maxPrice}
                                            onChange={(e) => dispatch(setPriceFilter({ min: filters.minPrice, max: e.target.value }))}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <h4 className="font-medium text-white leading-none">Chains</h4>
                                    <span className="text-xs text-zinc-500">{filters.chains.length} selected</span>
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                    {["SOL", "ETH", "BASE", "ARB", "MATIC"].map(c => (
                                        <label key={c} className="flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                className="rounded border-zinc-700 bg-zinc-950 text-blue-600 focus:ring-blue-600 focus:ring-offset-zinc-900"
                                                checked={filters.chains.includes(c)}
                                                onChange={() => dispatch(toggleChainFilter(c))}
                                            />
                                            {c}
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </PopoverContent>
                </Popover>
            </div>

            <div className="min-h-[400px]">
                {isLoadingInitial ? (
                    <div className="space-y-2">
                        <div className="flex items-center justify-between py-2">
                            <Skeleton className="h-8 w-[200px]" />
                            <Skeleton className="h-8 w-[100px]" />
                        </div>
                        <div className="rounded-md border border-sidebar-border bg-sidebar overflow-hidden">
                            {Array.from({ length: 10 }).map((_, i) => (
                                <div key={i} className="flex items-center gap-4 p-4 border-b border-sidebar-border last:border-0">
                                    <Skeleton className="h-10 w-10 rounded-full" />
                                    <div className="space-y-2 flex-1">
                                        <Skeleton className="h-4 w-[150px]" />
                                        <Skeleton className="h-3 w-[100px]" />
                                    </div>
                                    <Skeleton className="h-8 w-[100px]" />
                                    <Skeleton className="h-8 w-[80px]" />
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <DataTable
                        columns={columns}
                        data={filteredTokens}
                        onRowClick={(row) => dispatch(openTokenModal(row.id))}
                    />
                )}
            </div>
        </div>
    );
}
