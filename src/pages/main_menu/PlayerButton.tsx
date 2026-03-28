import { Button } from '@mui/material'

export const playerButtonSize = 120
export const PlayerButton = ({
    playerNumber,
    setSelectedPlayerNumber,
    setCurrentPage
}: {
    playerNumber: number
    setSelectedPlayerNumber: (playerNumber: number) => void
    setCurrentPage: (page: 'main_menu' | 'word_page') => void
}) => {
    return (
        <Button
            onClick={() => {
                setSelectedPlayerNumber(playerNumber)
                setCurrentPage('word_page')
            }}
            variant='outlined'
            style={{
                height: `${playerButtonSize}px`,
                width: `${playerButtonSize}px`
            }}
        >
            Player {playerNumber}
        </Button>
    )
}
