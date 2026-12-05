import { useIngredientStore } from '../model/ingredientStore'
import type { Drink } from '../model/types'
import {
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@mui/material'
import { Typography } from '@mui/material'

type StaticCardProps = {
    drink: Drink
}

export default function StaticCard({ drink }: StaticCardProps) {
    const ingredients = useIngredientStore((state) => state.ingredients)
    return (
            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 400 }} aria-label={`${drink.strDrink} ingredients`}>
                    <TableHead>
                        <TableRow>
                            <TableCell colSpan={3} align="left">
                                <Typography variant="subtitle1">
                                    {drink.strDrink}
                                </Typography>
                            </TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell>No.</TableCell>
                            <TableCell>Ingredient</TableCell>
                            <TableCell>Measure</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {ingredients.map(({ ingredient, measure }, index) => (
                            <TableRow key={index}>
                                <TableCell>{index + 1}</TableCell>
                                <TableCell>{ingredient}</TableCell>
                                <TableCell>{measure ?? ''}</TableCell>
                            </TableRow>
                        ))}
                        <TableRow>
                            <TableCell colSpan={2} >
                                <Typography variant="subtitle1">
                                    Total ingredients:
                                </Typography>
                            </TableCell>
                            <TableCell>
                                <Typography variant="subtitle1">
                                    {drink.ingredients.length}
                                </Typography>
                            </TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </TableContainer>
    )
}
