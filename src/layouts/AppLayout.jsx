import React, { useContext } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
} from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { useTheme } from '@mui/material/styles';
import { ColorModeContext } from '../services/theme';
import Navigation from '../components/core/Navigation';
import Footer from '../components/core/Footer';
import CookieBanner from '../components/core/CookieBanner';

function AppLayout({ children }) {
  const theme = useTheme();
  const colorMode = useContext(ColorModeContext);
  const location = useLocation();

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'Story', to: '/history' },
    { label: 'Pricing', to: '/pricing' },
    { label: 'Contact', to: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.default',
      }}
    >
      {/* NAVBAR */}
      <AppBar
        position="static"
        elevation={0}
        sx={{
          bgcolor: 'background.default',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Toolbar
  sx={{
    maxWidth: 1200,
    mx: 'auto',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
  }}
>

  {/* COLUMNA IZQUIERDA: LOGO */}
  <Box sx={{ flex: 1 }}>
    <Typography
      variant="h6"
      component={RouterLink}
      to="/"
      sx={{
        textDecoration: 'none',
        fontFamily: '"Playfair Display", serif',
        fontWeight: 700,
        fontSize: 24,
        letterSpacing: '-0.02em',
        color: theme.palette.mode === 'dark' ? '#FFFFFF' : '#5A122A',
        transition: 'color 0.3s ease',
      }}
    >
      VINEA
    </Typography>
  </Box>

  {/* COLUMNA CENTRAL: NAVIGATION CENTRADO */}
  <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
    <Navigation navItems={navItems} isActive={isActive} />
  </Box>

  {/* COLUMNA DERECHA: DARK MODE BUTTON */}
  <Box sx={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
    <IconButton
      onClick={colorMode.toggleColorMode}
      sx={{
        color: theme.palette.mode === 'dark' ? '#FFFFFF' : '#5A122A',
        transition: 'color 0.3s ease',
      }}
    >
      {theme.palette.mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
    </IconButton>
  </Box>

</Toolbar>

      </AppBar>

      {/* CONTENIDO DE LA PÁGINA */}
      <Box
        sx={{
          flex: 1,
          width: '100%',
          // SIN mt → la Home se pega a la navbar
        }}
      >
        {children}
      </Box>

      {/* FOOTER + COOKIES */}
      <Footer />
      <CookieBanner />
    </Box>
  );
}

export default AppLayout;
