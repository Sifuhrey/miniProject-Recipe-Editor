import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import BottomCard from '../bottom/BottomCard'
import Title from '../Title'
import TopCard from '../top/TopCard'

function App() {
    const queryClient = new QueryClient()
    return (
        <QueryClientProvider client={queryClient}>
        <div className="relative flex h-screen w-screen flex-col items-center justify-start p-20">
            <div className="absolute inset-0 bg-[url('src/assets/bg_cocktail.jpg')] bg-cover opacity-60" />
            <div className="relative flex flex-col items-center gap-12">
                <Title />
                <TopCard />
                <BottomCard />
            </div>
            </div>
        </QueryClientProvider>
    )
}

export default App
