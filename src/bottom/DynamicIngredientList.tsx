import DynamicIngredientCard from "./DynamicIngredientCard";


export default function DynamicIngredientList() {
    return (
        <div className="flex flex-col gap-2">
            <DynamicIngredientCard />
            <DynamicIngredientCard />
        </div>
    )
}
