import { Box, TextField, Typography } from '@mui/material'
import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { updateIngredient } from '../model/IngredientSlice'
import type { Drink } from '../model/types'

type EditableCardProps = {
    drink: Drink
}

export default function EditableCard({ drink }: EditableCardProps) {
    const ingredients = useAppSelector((state) => state.ingredients)
    const dispatch = useAppDispatch()
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <Typography>{drink.strDrink}</Typography>
            {ingredients.map(({ ingredient, measure }, index) => (
                <Box key={index} sx={{ display: 'flex', gap: 2 }}>
                    <TextField
                        label={`Ingredient ${index + 1}`}
                        variant="outlined"
                        placeholder="Ingredient"
                        value={ingredient}
                        onChange={(e) =>
                            dispatch(
                                updateIngredient({
                                    index,
                                    field: 'ingredient',
                                    value: e.target.value,
                                })
                            )
                        }
                    />
                    <TextField
                        label={`Measure ${index + 1}`}
                        variant="outlined"
                        placeholder="Quantity"
                        value={measure ?? ''}
                        onChange={(e) =>
                            dispatch(
                                updateIngredient({
                                    index,
                                    field: 'measure',
                                    value: e.target.value,
                                })
                            )
                        }
                    />
                </Box>
            ))}
        </Box>
    )
}
