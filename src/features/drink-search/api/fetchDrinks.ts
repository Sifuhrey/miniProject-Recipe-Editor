import type { Drink, Ingredient } from '../model/types'

type ApiDrink = {
    strDrink: string
    [key: `strIngredient${number}`]: string | null
    [key: `strMeasure${number}`]: string | null
}

export default async function fetchDrinks(
    query: string
): Promise<{ drinks: Drink[] }> {
    const url = `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`
    const response = await fetch(url)
    if (!response.ok) {
        throw new Error('Failed to fetch drinks')
    }

    const data = (await response.json()) as { drinks: ApiDrink[] | null }
    const drinks = (data.drinks ?? []).map((rawDrink): Drink => {
        const ingredients: Ingredient[] = Array.from(
            { length: 15 },
            (_, index) => ({
                ingredient: rawDrink[`strIngredient${index + 1}`],
                measure: rawDrink[`strMeasure${index + 1}`],
            })
        ).filter(
            (item): item is Ingredient =>
                item.ingredient !== null && item.ingredient.trim() !== ''
        )

        return { strDrink: rawDrink.strDrink, ingredients }
    })

    return { drinks }
}
