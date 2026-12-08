import { configureStore } from '@reduxjs/toolkit'
import ingredientReducer from '../features/drink-search/model/IngredientSlice'
import searchReducer from '../features/drink-search/model/SearchSlice'

export const store = configureStore({
    reducer: {
        ingredients: ingredientReducer,
        search: searchReducer,
    },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store
