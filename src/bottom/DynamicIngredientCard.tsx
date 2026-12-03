import type { Drink } from "../Drink"

type DynamicIngredientCardProps = {
    drink: Drink;
};

export default function DynamicIngredientCard({ drink }: DynamicIngredientCardProps) {
    const ingredients = Array.from({ length: 15 }, (_, index) => ({
        ingredient: drink[`strIngredient${index + 1}` as keyof Drink],
        measure: drink[`strMeasure${index + 1}` as keyof Drink],
    })).filter(({ ingredient }) => typeof ingredient === "string" && ingredient.trim() !== "");

    return (
        <div className="flex flex-col gap-2">
            <p className="text-lg font-bold">{drink.strDrink}</p>
            {ingredients.map(({ ingredient, measure }, index) => (
                <div key={index} className="flex gap-2">
                    <input
                        type="text"
                        placeholder="Ingredient"
                        value={ingredient || ""}
                        readOnly
                        className="border border-gray-300 p-2 rounded-md w-64"
                    />
                    <input
                        type="text"
                        placeholder="Quantity"
                        value={measure || ""}
                        readOnly
                        className="border border-gray-300 p-2 rounded-md w-32"
                    />
                </div>
            ))}
        </div>
    )
}
