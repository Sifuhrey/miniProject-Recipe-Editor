import type { Drink } from "./Drink"

export default async function fetchData(query: string): Promise<{ drinks: Drink[] }> { 
    const url = `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`;
    const response = await fetch(url)
    const data = await response.json()
    return data as { drinks: Drink[] } // Type assertion
}