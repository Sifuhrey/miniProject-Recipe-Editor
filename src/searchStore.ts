import { create } from "zustand";

interface searchStore {
    inputValue: string;
    query: string;
    setInputValue: (inputValue: string) => void;
    setQuery: (query: string) => void;
}

export const useSearchStore = create<searchStore>((set) => ({
    inputValue: '',
    query: '',
    setInputValue: (inputValue) => set({ inputValue }),
    setQuery: (query) => set({ query }),
}));
