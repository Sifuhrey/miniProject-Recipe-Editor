import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

const searchSlice = createSlice({
    name: 'search',
    initialState: { query: '' },
    reducers: {
        setQuery: (state, action: PayloadAction<string>) => {
            state.query = action.payload
        },
    },
})

export const { setQuery } = searchSlice.actions
export default searchSlice.reducer
