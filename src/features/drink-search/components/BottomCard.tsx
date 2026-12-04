import IngredientList from './IngredientList'
import SearchForm from './SearchForm'

export default function BottomCard() {
    return (
        <div className="bg-white dark:bg-slate-800 text-gray-900 dark:text-white p-4 shadow-2xl rounded-2xl gap-8 flex flex-col border border-emerald-600 dark:border-emerald-400">
            <SearchForm />
            <IngredientList variant="dynamic" />
        </div>
    )
}
