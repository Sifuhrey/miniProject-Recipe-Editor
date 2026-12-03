import type { Drink } from "../Drink"

type DynamicCardProps = {
    drink: Drink;
};

export default function DynamicCard({ drink }: DynamicCardProps) {
    return (
        <div className="flex flex-col gap-2">
            <p className="font-semibold">{drink.strDrink}</p>
            {drink.ingredients.map(({ ingredient, measure }, index) => (
                <div key={index} className="flex gap-2">
                    <input
                        type="text"
                        placeholder="Ingredient"
                        defaultValue={ingredient || ""}
                        
                        className="border border-gray-300 p-2 rounded-md w-64"
                    />
                    <input
                        type="text"
                        placeholder="Quantity"
                        defaultValue={measure || ""}
                        
                        className="border border-gray-300 p-2 rounded-md w-40"
                    />
                </div>
            ))}
        </div>
    )
}
