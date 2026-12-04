import { create } from 'zustand'
import type { Ingredient } from './types'

type ingredientStore = {
    ingredients: Ingredient[]
    setIngredients: (ingredients: Ingredient[]) => void
    updateIngredient: (
        index: number,
        field: keyof Ingredient,
        value: string
    ) => void
}

export const useIngredientStore = create<ingredientStore>((set) => ({
    ingredients: [],
    setIngredients: (ingredients) => set({ ingredients }),
    updateIngredient: (index, field, value) =>
        set((state) => ({
            ingredients: state.ingredients.map((item, i) =>
                i === index ? { ...item, [field]: value } : item
            ),
        })),
}))
