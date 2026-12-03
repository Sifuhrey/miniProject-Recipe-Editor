import DynamicIngredientCard from "./DynamicIngredientCard";
import { useSearchStore } from "../searchStore";
import { useQuery } from "@tanstack/react-query";
import fetchData from "../fetchData";


export default function IngredientList() {
    const query = useSearchStore((state) => state.query)
    const { data, isLoading, isError } = useQuery({
        queryKey: ['drinks', query],
        queryFn: () => fetchData(query),
    })
    if (isLoading) {
        return <p>Loading...</p>
    }
    if (isError) {
        return <p>Error occurred while fetching data.</p>
    }
    const drink = data?.drinks?.[0]
    return (

        <div className="flex flex-col gap-2">
            {drink && <DynamicIngredientCard drink={drink} />}
        </div>
    )
}
