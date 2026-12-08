import { Box } from '@mui/material'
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

const queryClient = new QueryClient()
function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <ThemeProvider theme={theme}>
                <Box
                    sx={{
                        position: 'relative',
                        display: 'flex',
                        minHeight: '100vh',
                        width: '100%',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'flex-start',
                        p: 10,
                    }}
                >
                    <Box
                        sx={{
                            position: 'absolute',
                            inset: 0,
                            backgroundImage: `url(${cocktailBackground})`,
                            backgroundRepeat: 'repeat-y',
                            backgroundSize: '100% auto',
                            opacity: 0.6,
                        }}
                    />
                    <Box
                        sx={{
                            position: 'relative',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: 6,
                        }}
                    >
                        <Title />
                        <IngredientList variant="static" />
                        <BottomCard />
                    </Box>
                </Box>
            </ThemeProvider>
        </QueryClientProvider>
    )
}

export default App
