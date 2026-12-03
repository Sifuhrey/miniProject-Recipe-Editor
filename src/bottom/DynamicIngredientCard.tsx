

export default function DynamicIngredientCard() {
    return (
        <div className="flex gap-2">
            <input type="text" placeholder="Ingredient" className="border border-gray-300 p-2 rounded-md w-64 " />
            <input type="text" placeholder="Quantity" className="border border-gray-300 p-2 rounded-md w-32 " />
        </div>
    )
}
