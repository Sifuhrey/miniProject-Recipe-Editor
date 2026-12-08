import { useQuery } from '@tanstack/react-query'
import fetchDrinks from '../api/fetchDrinks'
import { useSearchStore } from '../model/searchStore'
import EditableCard from './EditableCard'
import TableCard from './TableCard'
import { useIngredientStore } from '../model/ingredientStore'
import { useEffect } from 'react'
import { Box, CircularProgress, Typography } from '@mui/material'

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
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 2,
                }}
            >
                <Typography component="p">Searching for "{query}"</Typography>
                <CircularProgress />
            </Box>
        )
    }
    if (isError) {
        return (
            <Typography component="p">
                Error occurred while fetching data.
            </Typography>
        )
    }

    if (!drink && variant === 'dynamic') {
        return (
            <Typography component="p">
                {query.trim() ? 'Drink not found' : 'Choose drink first'}
            </Typography>
        )
    }
    const Card = variant === 'static' ? TableCard : EditableCard
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {drink && <Card drink={drink} />}
        </Box>
    )
}
