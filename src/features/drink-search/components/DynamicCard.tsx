import { useIngredientStore } from '../model/ingredientStore'
import type { Drink } from '../model/types'

type DynamicCardProps = {
    drink: Drink
}

export default function DynamicCard({ drink }: DynamicCardProps) {
    const ingredients = useIngredientStore((state) => state.ingredients)
    const updateIngredient = useIngredientStore(
        (state) => state.updateIngredient
    )
    return (
        <div className="flex flex-col gap-2">
            <p className="font-semibold">{drink.strDrink}</p>
            {ingredients.map(({ ingredient, measure }, index) => (
                <div key={index} className="flex gap-2">
                    <input
                        type="text"
                        placeholder="Ingredient"
                        value={ingredient}
                        onChange={(e) =>
                            updateIngredient(
                                index,
                                'ingredient',
                                e.target.value
                            )
                        }
                        className="border border-gray-300 p-2 rounded-md w-64"
                    />
                    <input
                        type="text"
                        placeholder="Quantity"
                        value={measure ?? ''}
                        onChange={(e) =>
                            updateIngredient(index, 'measure', e.target.value)
                        }
                        className="border border-gray-300 p-2 rounded-md w-40"
                    />
                </div>
            ))}
        </div>
    )
}
