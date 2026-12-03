import { useQuery } from '@tanstack/react-query'
import fetchDrinks from '../api/fetchDrinks'
import { useSearchStore } from '../model/searchStore'
import DynamicCard from './DynamicCard'
import StaticCard from './StaticCard'

type IngredientListProps = {
    variant: 'static' | 'dynamic'
}

export default function IngredientList({ variant }: IngredientListProps) {
    const query = useSearchStore((state) => state.query)
    const { data, isLoading, isError } = useQuery({
        queryKey: ['drinks', query],
        queryFn: () => fetchDrinks(query),
        enabled: query.trim().length > 0,
    })
    if (isLoading) {
        return <p>Loading...</p>
    }
    if (isError) {
        return <p>Error occurred while fetching data.</p>
    }
    const drink = data?.drinks?.[0]
    if (!drink) {
        return <p>{query.trim() ? 'Drink not found' : 'Choose drink first'}</p>
    }
    const Card = variant === 'static' ? StaticCard : DynamicCard
    return (
        <div className="flex flex-col gap-2">
            {drink && <Card drink={drink} />}
        </div>
    )
}
