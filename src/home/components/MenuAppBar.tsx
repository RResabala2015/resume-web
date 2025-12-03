import * as React from 'react'
import { PaletteMode } from '@mui/material'
import Box from '@mui/material/Box'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import MenuItem from '@mui/material/MenuItem'
import Drawer from '@mui/material/Drawer'
import MenuIcon from '@mui/icons-material/Menu'
import ToggleColorMode from './ToggleColorMode'
import PersonIcon from '@mui/icons-material/Person'
import AccountBoxIcon from '@mui/icons-material/AccountBox'
import StarIcon from '@mui/icons-material/Star'
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter'
import ComputerIcon from '@mui/icons-material/Computer'
import MarkEmailUnreadIcon from '@mui/icons-material/MarkEmailUnread'

const logoStyle = {
    width: '120px',
    height: 'auto',
    cursor: 'pointer'
}

interface MenuAppBarProps {
    mode: PaletteMode
    toggleColorMode: () => void
}

function MenuAppBar({ mode, toggleColorMode }: MenuAppBarProps) {
    const [open, setOpen] = React.useState(false)

    const toggleDrawer = (newOpen: boolean) => () => {
        setOpen(newOpen)
    }

    const scrollToSection = (sectionId: string) => {
        const sectionElement = document.getElementById(sectionId)
        const offset = 128
        if (sectionElement) {
            const targetScroll = sectionElement.offsetTop - offset
            sectionElement.scrollIntoView({ behavior: 'smooth' })
            window.scrollTo({
                top: targetScroll,
                behavior: 'smooth'
            })
            setOpen(false)
        }
    }

    return (
        <div>
            <AppBar
                position="fixed"
                sx={{
                    boxShadow: 0,
                    bgcolor: 'transparent',
                    backgroundImage: 'none',
                    mt: 2
                }}
            >
                <Container maxWidth="lg">
                    <Toolbar
                        variant="regular"
                        sx={(theme) => ({
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            flexShrink: 0,
                            borderRadius: '999px',
                            bgcolor: theme.palette.mode === 'light' ? 'rgba(255, 255, 255, 0.4)' : 'rgba(0, 0, 0, 0.4)',
                            backdropFilter: 'blur(24px)',
                            maxHeight: 40,
                            border: '1px solid',
                            borderColor: 'divider',
                            boxShadow:
                                theme.palette.mode === 'light'
                                    ? `0 0 1px rgba(85, 166, 246, 0.1), 1px 1.5px 2px -1px rgba(85, 166, 246, 0.15), 4px 4px 12px -2.5px rgba(85, 166, 246, 0.15)`
                                    : '0 0 1px rgba(2, 31, 59, 0.7), 1px 1.5px 2px -1px rgba(2, 31, 59, 0.65), 4px 4px 12px -2.5px rgba(2, 31, 59, 0.65)'
                        })}
                    >
                        <Box
                            sx={{
                                flexGrow: 1,
                                display: 'flex',
                                alignItems: 'center',
                                ml: '-18px',
                                px: 0
                            }}
                        >
                            <img src={'/static/images/logo.svg'} style={logoStyle} alt="logo of RRDev" />
                            <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
                                <MenuItem onClick={() => scrollToSection('hero')} sx={{ py: '6px', px: '12px' }}>
                                    <Typography variant="h6" color="text.primary">
                                        About
                                    </Typography>
                                </MenuItem>
                                <MenuItem onClick={() => scrollToSection('about-me')} sx={{ py: '6px', px: '12px' }}>
                                    <Typography variant="h6" color="text.primary">
                                        Personal Information
                                    </Typography>
                                </MenuItem>
                                <MenuItem onClick={() => scrollToSection('testimonials')} sx={{ py: '6px', px: '12px' }}>
                                    <Typography variant="h6" color="text.primary">
                                        Skills
                                    </Typography>
                                </MenuItem>
                                <MenuItem onClick={() => scrollToSection('highlights')} sx={{ py: '6px', px: '12px' }}>
                                    <Typography variant="h6" color="text.primary">
                                        Experience
                                    </Typography>
                                </MenuItem>
                                <MenuItem onClick={() => scrollToSection('pricing')} sx={{ py: '6px', px: '12px' }}>
                                    <Typography variant="h6" color="text.primary">
                                        References
                                    </Typography>
                                </MenuItem>
                                <MenuItem onClick={() => scrollToSection('faq')} sx={{ py: '6px', px: '12px' }}>
                                    <Typography variant="h6" color="text.primary">
                                        Contact
                                    </Typography>
                                </MenuItem>
                            </Box>
                        </Box>
                        <Box
                            sx={{
                                display: { xs: 'none', md: 'flex' },
                                gap: 0.5,
                                alignItems: 'center'
                            }}
                        >
                            <ToggleColorMode mode={mode} toggleColorMode={toggleColorMode} />
                        </Box>
                        <Box sx={{ display: { sm: '', md: 'none' } }}>
                            <Button variant="text" color="primary" aria-label="menu" onClick={toggleDrawer(true)} sx={{ minWidth: '30px', p: '4px' }}>
                                <MenuIcon />
                            </Button>
                            <Drawer anchor="top" open={open} onClose={toggleDrawer(false)}>
                                <Box
                                    sx={{
                                        minWidth: '60dvw',
                                        p: 2,
                                        backgroundColor: 'background.paper',
                                        flexGrow: 1
                                    }}
                                >
                                    <Box
                                        sx={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'end',
                                            flexGrow: 1
                                        }}
                                    >
                                        <ToggleColorMode mode={mode} toggleColorMode={toggleColorMode} />
                                    </Box>
                                    <MenuItem onClick={() => scrollToSection('hero')} sx={{ py: '6px', px: '12px' }}>
                                        <PersonIcon />
                                        About
                                    </MenuItem>
                                    <MenuItem onClick={() => scrollToSection('about-me')} sx={{ py: '6px', px: '12px' }}>
                                        <AccountBoxIcon />
                                        Personal Information
                                    </MenuItem>
                                    <MenuItem onClick={() => scrollToSection('testimonials')} sx={{ py: '6px', px: '12px' }}>
                                        <StarIcon />
                                        Skills
                                    </MenuItem>
                                    <MenuItem onClick={() => scrollToSection('highlights')} sx={{ py: '6px', px: '12px' }}>
                                        <BusinessCenterIcon />
                                        Experience
                                    </MenuItem>
                                    <MenuItem onClick={() => scrollToSection('pricing')} sx={{ py: '6px', px: '12px' }}>
                                        <ComputerIcon />
                                        References
                                    </MenuItem>
                                    <MenuItem onClick={() => scrollToSection('faq')} sx={{ py: '6px', px: '12px' }}>
                                        <MarkEmailUnreadIcon />
                                        Contact
                                    </MenuItem>
                                </Box>
                            </Drawer>
                        </Box>
                    </Toolbar>
                </Container>
            </AppBar>
        </div>
    )
}

export default MenuAppBar
