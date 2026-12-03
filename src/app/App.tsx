import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BottomCard, TopCard } from '../features/drink-search'
import Title from '../shared/components/Title'
import cocktailBackground from '../features/drink-search/assets/bg_cocktail.jpg'

function App() {
    const queryClient = new QueryClient()
    return (
        <QueryClientProvider client={queryClient}>
            <div className="relative flex min-h-screen w-full flex-col items-center justify-start p-20">
                <div
                    className="absolute inset-0 bg-repeat-y bg-size-[100%_auto] opacity-60"
                    style={{ backgroundImage: `url(${cocktailBackground})` }}
                />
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
