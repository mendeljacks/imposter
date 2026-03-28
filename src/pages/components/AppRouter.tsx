import { useState } from 'react'
import { MainMenuPage } from '../main_menu/MainMenu'
import { WordPage } from '../word/Word'

type Page = 'main_menu' | 'word_page'
export const AppRouter = () => {
    const [currentPage, setCurrentPage] = useState('main_menu' as Page)
    const [selectedPlayerNumber, setSelectedPlayerNumber] = useState(0)
    return (
        <div>
            {currentPage === 'main_menu' && (
                <MainMenuPage
                    setCurrentPage={setCurrentPage}
                    setSelectedPlayerNumber={setSelectedPlayerNumber}
                />
            )}
            {currentPage === 'word_page' && (
                <WordPage
                    selectedPlayerNumber={selectedPlayerNumber}
                    setCurrentPage={setCurrentPage}
                />
            )}
        </div>
    )
}
