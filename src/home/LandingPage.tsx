import * as React from 'react'
import { PaletteMode } from '@mui/material'
import CssBaseline from '@mui/material/CssBaseline'
import Box from '@mui/material/Box'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import MenuAppBar from './components/MenuAppBar'
import Hero from './components/Hero'
import LogoCollection from './components/LogoCollection'
import Highlights from './components/Highlights'
import Pricing from './components/Pricing'
import About from './components/About'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import getLPTheme from './components/getLPTheme'

interface ToggleCustomThemeProps {
    showCustomTheme: boolean
    toggleCustomTheme: () => void
}

function ToggleCustomTheme({ showCustomTheme, toggleCustomTheme }: ToggleCustomThemeProps) {
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                width: '100dvw',
                position: 'fixed',
                bottom: 24
            }}
        >
            <ToggleButtonGroup
                color="primary"
                exclusive
                value={showCustomTheme}
                onChange={toggleCustomTheme}
                aria-label="Platform"
                sx={{
                    backgroundColor: 'background.default',
                    '& .Mui-selected': {
                        pointerEvents: 'none'
                    }
                }}
            ></ToggleButtonGroup>
        </Box>
    )
}

export default function LandingPage() {
    const [mode, setMode] = React.useState<PaletteMode>('light')
    const [showCustomTheme, setShowCustomTheme] = React.useState(true)
    const LPtheme = createTheme(getLPTheme(mode))
    const defaultTheme = createTheme({ palette: { mode } })

    const toggleColorMode = () => {
        setMode((prev) => (prev === 'dark' ? 'light' : 'dark'))
    }

    const toggleCustomTheme = () => {
        setShowCustomTheme((prev) => !prev)
    }

    return (
        <ThemeProvider theme={showCustomTheme ? LPtheme : defaultTheme}>
            <CssBaseline />
            <MenuAppBar mode={mode} toggleColorMode={toggleColorMode} />
            <Hero />
            <Box sx={{ bgcolor: 'background.default' }}>
                {/* <LogoCollection /> */}
                <About />
                <Testimonials />
                <Highlights />
                <Pricing />
                <FAQ />
                <Footer />
            </Box>
            <ToggleCustomTheme showCustomTheme={showCustomTheme} toggleCustomTheme={toggleCustomTheme} />
        </ThemeProvider>
    )
}
