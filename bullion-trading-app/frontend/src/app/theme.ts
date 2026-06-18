'use client';

import { createTheme } from '@mui/material/styles';

// Custom color palette
const palette = {
  primary: {
    main: '#121212', // Dark black
    light: '#1e1e1e',
    dark: '#000000',
    contrastText: '#ffffff',
  },
  secondary: {
    main: '#FFD700', // Gold
    light: '#ffdf4d',
    dark: '#b29700',
    contrastText: '#000000',
  },
  background: {
    default: '#121212',
    paper: '#1e1e1e',
  },
  text: {
    primary: '#e0e0e0',
    secondary: '#a0a0a0',
  },
  divider: 'rgba(255, 215, 0, 0.12)',
};

// Create theme instance
const theme = createTheme({
  palette: {
    mode: 'dark',
    ...palette,
  },
  typography: {
    fontFamily: [
      'Inter',
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
    h1: {
      fontWeight: 600,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontWeight: 600,
      letterSpacing: '-0.02em',
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(45deg, #121212 0%, #1a1a1a 100%)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.25)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '8px 24px',
          fontWeight: 600,
          '&.MuiButton-contained': {
            boxShadow: '0 2px 10px rgba(255, 215, 0, 0.2)',
            '&:hover': {
              boxShadow: '0 4px 14px rgba(255, 215, 0, 0.3)',
            },
          },
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          paddingTop: '2rem',
          paddingBottom: '2rem',
        },
      },
    },
  },
});

export default theme;
