import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { fetchMockTokens, socketService } from "@/lib/mockServices";
import { TokenCategory, TokenPriceUpdate, TokensResponse } from "@/lib/tokenUtils";

export function useTokenData(category: TokenCategory) {
    const queryClient = useQueryClient();
    const queryKey = ["tokens", category];

    const { data, isLoading, error } = useQuery({
        queryKey,
        queryFn: () => fetchMockTokens(category),
        staleTime: Infinity,    
    });

    useEffect(() => {
        socketService.connect();

        const unsubscribe = socketService.subscribe((update: TokenPriceUpdate) => {
            queryClient.setQueryData<TokensResponse>(queryKey, (oldData) => {
                if (!oldData) return oldData;

                const newTokens = oldData.data.map((token) => {
                    if (token.id === update.id) {
                        return {
                            ...token,
                            price: update.price,
                            priceChange5m: update.priceChange5m,
                            lastUpdated: update.lastUpdated,
                        };
                    }
                    return token;
                });

                return {
                    ...oldData,
                    data: newTokens,
                };
            });
        });

        return () => {
            unsubscribe();
            socketService.disconnect();
        };
    }, [category, queryClient, queryKey]);

    return { data, isLoading, error };
}
