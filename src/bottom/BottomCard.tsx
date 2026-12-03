import DynamicIngredientList from "./DynamicIngredientList";
import SearchForm from "./SearchForm";

export default function BottomCard() {
    return (
        <div className="bg-white p-4 rounded-2xl gap-8 flex flex-col border border-emerald-600">
            <SearchForm />
            <DynamicIngredientList />
        </div>
    )
}
