import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type TokenTab = "new" | "final" | "migrated";

export type SortDirection = "asc" | "desc";

interface FilterState {
    minPrice: string;
    maxPrice: string;
    chains: string[];
}

interface UIState {
    activeTab: TokenTab;

    sort: {
        key: string | null;
        direction: SortDirection;
    };

    filters: FilterState;

    selectedTokenId: string | null;

    isTokenModalOpen: boolean;
}

const initialState: UIState = {
    activeTab: "new",

    sort: {
        key: null,
        direction: "asc",
    },

    filters: {
        minPrice: "",
        maxPrice: "",
        chains: ["SOL", "ETH", "BASE", "ARB", "MATIC"],
    },

    selectedTokenId: null,

    isTokenModalOpen: false,
};

const uiSlice = createSlice({
    name: "ui",
    initialState,
    reducers: {
        setActiveTab(state, action: PayloadAction<TokenTab>) {
            state.activeTab = action.payload;
        },

        setSort(
            state,
            action: PayloadAction<{ key: string; direction: SortDirection }>
        ) {
            state.sort = action.payload;
        },

        resetSort(state) {
            state.sort = {
                key: null,
                direction: "asc",
            };
        },

        setPriceFilter(state, action: PayloadAction<{ min: string; max: string }>) {
            if (!state.filters) {
                state.filters = { minPrice: "", maxPrice: "", chains: ["SOL", "ETH", "BASE", "ARB", "MATIC"] };
            }
            state.filters.minPrice = action.payload.min;
            state.filters.maxPrice = action.payload.max;
        },

        toggleChainFilter(state, action: PayloadAction<string>) {
            if (!state.filters) {
                state.filters = { minPrice: "", maxPrice: "", chains: ["SOL", "ETH", "BASE", "ARB", "MATIC"] };
            }
            const chain = action.payload;
            if (state.filters.chains.includes(chain)) {
                state.filters.chains = state.filters.chains.filter((c) => c !== chain);
            } else {
                state.filters.chains.push(chain);
            }
        },

        openTokenModal(state, action: PayloadAction<string>) {
            state.selectedTokenId = action.payload;
            state.isTokenModalOpen = true;
        },

        closeTokenModal(state) {
            state.selectedTokenId = null;
            state.isTokenModalOpen = false;
        },
    },
});

export const {
    setActiveTab,
    setSort,
    resetSort,
    setPriceFilter,
    toggleChainFilter,
    openTokenModal,
    closeTokenModal,
} = uiSlice.actions;

export default uiSlice.reducer;
