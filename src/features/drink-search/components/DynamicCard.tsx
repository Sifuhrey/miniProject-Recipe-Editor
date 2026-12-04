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
            <p className="font-semibold text-gray-900 dark:text-white">{drink.strDrink}</p>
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
                        className="bg-white dark:bg-slate-800 text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 border border-gray-300 dark:border-slate-600 p-2 rounded-md w-64"
                    />
                    <input
                        type="text"
                        placeholder="Quantity"
                        value={measure ?? ''}
                        onChange={(e) =>
                            updateIngredient(index, 'measure', e.target.value)
                        }
                        className="bg-white dark:bg-slate-800 text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 border border-gray-300 dark:border-slate-600 p-2 rounded-md w-40"
                    />
                </div>
            ))}
        </div>
    )
}
