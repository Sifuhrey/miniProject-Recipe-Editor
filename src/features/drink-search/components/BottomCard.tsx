import IngredientList from './IngredientList'
import SearchForm from './SearchForm'
import { Card } from '@mui/material'

export default function BottomCard() {
    return (
        <Card
            elevation={24}
            sx={(theme) => ({
                color: 'text.primary',
                p: 2,
                borderRadius: 4,
                gap: 4,
                display: 'flex',
                flexDirection: 'column',
                border: 1,
                borderColor:
                    theme.palette.mode === 'dark' ? '#34d399' : '#059669',
            })}
        >
            <SearchForm />
            <IngredientList variant="dynamic" />
        </Card>
    )
}
