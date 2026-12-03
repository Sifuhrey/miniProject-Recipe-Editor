export type Drink = {
    strDrink: string
    ingredients: Ingredient[]
}

export type Ingredient = {
    ingredient: string
    measure: string | null
}
