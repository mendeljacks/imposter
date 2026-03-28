import { Button, Typography } from '@mui/material'
import { MainCard } from '../components/Card'

export const WordPage = ({
    selectedPlayerNumber,
    setCurrentPage
}: {
    selectedPlayerNumber: number
    setCurrentPage: (page: 'main_menu' | 'word_page') => void
}) => {
    return (
        <MainCard title='Word Page'>
            <Typography
                variant='h6'
                style={{
                    whiteSpace: 'nowrap'
                }}
            >
                Hello player {selectedPlayerNumber}!
            </Typography>
            <Button
                onClick={() => {
                    setCurrentPage('main_menu')
                }}
            >
                Back
            </Button>
        </MainCard>
    )
}
