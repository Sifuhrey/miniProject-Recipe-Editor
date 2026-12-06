import { ThemeProvider, createTheme } from '@mui/material/styles'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import cocktailBackground from '../features/drink-search/assets/bg_cocktail.jpg'
import BottomCard from '../features/drink-search/components/BottomCard'
import IngredientList from '../features/drink-search/components/IngredientList'
import Title from '../shared/components/Title'

const theme = createTheme({
    colorSchemes: {
        dark: true,
    },
})

function App() {
    const queryClient = new QueryClient()
    return (
        <QueryClientProvider client={queryClient}>
            <ThemeProvider theme={theme}>
                <div className="relative flex min-h-screen w-full flex-col items-center justify-start p-20">
                    <div
                        className="absolute inset-0 bg-repeat-y bg-size-[100%_auto] opacity-60"
                        style={{
                            backgroundImage: `url(${cocktailBackground})`,
                        }}
                    />
                    <div className="relative flex flex-col items-center gap-12">
                        <Title />
                        <IngredientList variant="static" />
                        <BottomCard />
                    </div>
                </div>
            </ThemeProvider>
        </QueryClientProvider>
    )
}

export default App
