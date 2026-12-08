import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Ingredient } from './types'

const ingredientSlice = createSlice({
    name: 'ingredients',
    initialState: [] as Ingredient[],
    reducers: {
        setIngredients: (_state, action: PayloadAction<Ingredient[]>) =>
            action.payload,
        updateIngredient: (
            state,
            action: PayloadAction<{
                index: number
                field: keyof Ingredient
                value: string
            }>
        ) => {
            const { index, field, value } = action.payload
            if (state[index]) state[index][field] = value
        },
    },
})

export const { setIngredients, updateIngredient } = ingredientSlice.actions
export default ingredientSlice.reducer
