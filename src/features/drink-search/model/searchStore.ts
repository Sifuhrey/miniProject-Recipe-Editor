import { create } from 'zustand'

interface searchStore {
    query: string
    setQuery: (query: string) => void
}

export const useSearchStore = create<searchStore>((set) => ({
    query: '',
    setQuery: (query) => set({ query }),
}))
