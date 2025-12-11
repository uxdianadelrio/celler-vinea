import { createTheme } from '@mui/material/styles';
import { createContext } from 'react';

export const ColorModeContext = createContext({
  toggleColorMode: () => {},
});

const getDesignTokens = (mode) => {
  const isLight = mode === 'light';

  
  const burgundy = '#5A122A';
  const gold = '#C9A961';
  const goldLight = '#E8D7AB';
  const white = '#FFFFFF';
  const cream = '#FAF8F5';
  const grayLight = '#F5F5F5';
  const gray = '#666666';
  const black = '#1A1A1A';

  return {
    palette: {
      mode,
      ...(isLight
        ? {
            primary: { main: burgundy },
            secondary: { main: gold },
            background: {
              default: cream,
              paper: white,
            },
            text: {
              primary: black,
              secondary: gray,
            },
          }
        : {
            primary: { main: burgundy },
            secondary: { main: gold },
            background: {
              default: '#1A1A1A',
              paper: '#0F0F0F',
            },
            text: {
              primary: cream,
              secondary: grayLight,
            },
          }),
    },

    typography: {
      fontFamily:
        "'Montserrat', system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      h1: {
        fontFamily: "'Playfair Display', 'Times New Roman', serif",
        fontWeight: 700,
        fontSize: '3.5rem',
        lineHeight: 1.1,
        letterSpacing: '-0.02em',
      },
      h2: {
        fontFamily: "'Playfair Display', 'Times New Roman', serif",
        fontWeight: 600,
        fontSize: '2.5rem',
        lineHeight: 1.2,
        letterSpacing: '-0.01em',
      },
      h3: {
        fontFamily: "'Playfair Display', 'Times New Roman', serif",
        fontWeight: 600,
        fontSize: '1.75rem',
        lineHeight: 1.3,
      },
      h4: {
        fontFamily: "'Playfair Display', 'Times New Roman', serif",
        fontWeight: 500,
        fontSize: '1.25rem',
        lineHeight: 1.4,
      },
      body1: {
        fontSize: '1rem',
        lineHeight: 1.7,
      },
      body2: {
        fontSize: '0.9rem',
        lineHeight: 1.6,
      },
      button: {
        textTransform: 'none',
        fontWeight: 500,
        letterSpacing: '0.08em',
      },
    },

    shape: {
      borderRadius: 8,
    },

    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            paddingInline: '1.75rem',
            paddingBlock: '0.75rem',
            borderRadius: 4,
          },
          containedPrimary: {
            backgroundColor: burgundy,
            color: white,
            '&:hover': {
              backgroundColor: '#430d1f',
            },
          },
          outlinedPrimary: {
            borderWidth: 2,
            borderColor: burgundy,
            color: burgundy,
            '&:hover': {
              backgroundColor: burgundy,
              color: white,
              borderColor: burgundy,
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            boxShadow: '0px 8px 20px rgba(0,0,0,0.06)',
          },
        },
      },
    },
  };
};

export const createAppTheme = (mode) => createTheme(getDesignTokens(mode));
