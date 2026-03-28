import { MainCard } from '../components/Card'
import { PlayerButton } from './PlayerButton'

export const MainMenuPage = ({
    setCurrentPage,
    setSelectedPlayerNumber
}: {
    setCurrentPage: (page: 'main_menu' | 'word_page') => void
    setSelectedPlayerNumber: (playerNumber: number) => void
}) => {
    return (
        <MainCard title='Main Menu'>
            <PlayerButton
                playerNumber={1}
                setCurrentPage={setCurrentPage}
                setSelectedPlayerNumber={setSelectedPlayerNumber}
            />
            <PlayerButton
                playerNumber={2}
                setCurrentPage={setCurrentPage}
                setSelectedPlayerNumber={setSelectedPlayerNumber}
            />
            <PlayerButton
                playerNumber={3}
                setCurrentPage={setCurrentPage}
                setSelectedPlayerNumber={setSelectedPlayerNumber}
            />
        </MainCard>
    )
}
