import { useQuery } from '@tanstack/react-query'
import fetchDrinks from '../api/fetchDrinks'
import { useSearchStore } from '../model/searchStore'
import DynamicCard from './DynamicCard'
import StaticCard from './StaticCard'
import { useIngredientStore } from '../model/ingredientStore'
import { useEffect } from 'react'

type IngredientListProps = {
    variant: 'static' | 'dynamic'
}

export default function IngredientList({ variant }: IngredientListProps) {
    const query = useSearchStore((state) => state.query)
    const setIngredients = useIngredientStore((state) => state.setIngredients)
    const { data, isLoading, isError } = useQuery({
        queryKey: ['drinks', query],
        queryFn: () => fetchDrinks(query),
        enabled: query.trim().length > 0,
    })
    const drink = data?.drinks?.[0]

    useEffect(() => {
        if (drink) setIngredients(drink.ingredients)
    }, [drink, setIngredients])

    if (isLoading && variant === 'dynamic') {
        return (
            <div className="flex items-center justify-center h-32 gap-4 ">
                <p className="text-gray-900 dark:text-white">Loading...</p>
                <div
                    className="w-8 h-8 border-2 border-blue-500
                        border-t-transparent rounded-full 
                        animate-spin"
                ></div>
            </div>
        )
    }
    if (isError) {
        return <p className="text-gray-900 dark:text-white">Error occurred while fetching data.</p>
    }

    if (!drink && variant === 'dynamic') {
        return (
            <p className="text-gray-900 dark:text-white">
                {query.trim() ? 'Drink not found' : 'Choose drink first'}
            </p>
        )
    }
    const Card = variant === 'static' ? StaticCard : DynamicCard
    return (
        <div className="flex flex-col gap-2 text-gray-900 dark:text-white">
            {drink && <Card drink={drink} />}
        </div>
    )
}
