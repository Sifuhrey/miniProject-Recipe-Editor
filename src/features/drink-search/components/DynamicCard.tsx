import { useIngredientStore } from '../model/ingredientStore'
import type { Drink } from '../model/types'
import { TextField, Typography } from '@mui/material'

type DynamicCardProps = {
    drink: Drink
}

export default function DynamicCard({ drink }: DynamicCardProps) {
    const ingredients = useIngredientStore((state) => state.ingredients)
    const updateIngredient = useIngredientStore(
        (state) => state.updateIngredient
    )
    return (
        <div className="flex flex-col gap-4">
            <Typography>{drink.strDrink}</Typography>
            {ingredients.map(({ ingredient, measure }, index) => (
                <div key={index} className="flex gap-2">
                    <TextField
                        label={`Ingredient ${index + 1}`}
                        variant="outlined"
                        placeholder="Ingredient"
                        value={ingredient}
                        onChange={(e) =>
                            updateIngredient(
                                index,
                                'ingredient',
                                e.target.value
                            )
                        }
                    />
                    <TextField
                        label={`Measure ${index + 1}`}
                        variant="outlined"
                        placeholder="Quantity"
                        value={measure ?? ''}
                        onChange={(e) =>
                            updateIngredient(index, 'measure', e.target.value)
                        }
                    />
                </div>
            ))}
        </div>
    )
}
