import { useIngredientStore } from '../model/ingredientStore'
import type { Drink } from '../model/types'

type StaticCardProps = {
    drink: Drink
}

export default function StaticCard({ drink }: StaticCardProps) {
    const ingredients = useIngredientStore((state) => state.ingredients)
    return (
        <div className="flex flex-col gap-2 bg-white border border-gray-300 p-2">
            <p className="font-semibold">{drink.strDrink}</p>
            {ingredients.map(({ ingredient, measure }, index) => (
                <div key={index} className="flex items-center gap-2 ">
                    <span className="w-5 text-right">{index + 1}.</span>
                    <input
                        type="text"
                        placeholder="Ingredient"
                        value={ingredient}
                        disabled
                        className=" p-2 rounded-md w-52 text-wrap"
                    />
                    <input
                        type="text"
                        placeholder=""
                        value={measure ?? ''}
                        disabled
                        className=" p-2 rounded-md w-32"
                    />
                </div>
            ))}
            <div className="flex flex-row justify-evenly items-center px-6">
                <p className="text-xl font-semibold">Total ingredients: </p>
                <p className="text-xl font-semibold">
                    {' '}
                    {drink.ingredients.length}
                </p>
            </div>
        </div>
    )
}
