import { Card, Typography } from '@mui/material'
import { playerButtonSize } from '../main_menu/PlayerButton'

export const MainCard = ({ children, title }: { children: React.ReactNode; title: string }) => {
    return (
        <Card
            style={{
                backgroundColor: '#f5f5f5',
                gap: '16px',
                display: 'grid',
                borderRadius: '8px',
                padding: '32px',
                margin: '32px'
            }}
        >
            <div
                style={{
                    width: '100%',
                    textAlign: 'center'
                }}
            >
                <Typography variant='h5'>{title}</Typography>
            </div>

            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: `repeat(auto-fill, ${playerButtonSize}px)`,
                    gap: '10px',
                    justifyContent: 'center'
                }}
            >
                {children}
            </div>
        </Card>
    )
}
