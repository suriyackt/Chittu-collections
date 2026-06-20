"use client";

import React, { createContext, useContext } from 'react';
import { createTheme, ThemeProvider, CssBaseline } from '@mui/material';
import EmotionRegistry from '@/components/EmotionRegistry';

const ThemeModeContext = createContext({
  toggleTheme: () => {},
});

export const useThemeMode = () => useContext(ThemeModeContext);

export default function CustomThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = createTheme({
    palette: {
      mode: 'light',
      primary: {
        main: '#1E1E1E', // Obsidian Charcoal
        contrastText: '#FAF9F6',
      },
      secondary: {
        main: '#3D4A3E', // Muted Sage Green
        contrastText: '#FFFFFF',
      },
      background: {
        default: '#FAF9F6', // Warm Off-white
        paper: '#FFFFFF',   // White
      },
      text: {
        primary: '#1E1E1E',
        secondary: '#6B6661', // Warm Slate/Taupe
      },
      divider: '#E5E0DA', // Sand border
    },
    typography: {
      fontFamily: [
        'Satoshi',
        '-apple-system',
        'BlinkMacSystemFont',
        '"Segoe UI"',
        'Roboto',
        'sans-serif',
      ].join(','),
      h1: {
        fontFamily: "'Cormorant Garamond', serif",
        fontWeight: 300,
        letterSpacing: '-0.02em',
      },
      h2: {
        fontFamily: "'Cormorant Garamond', serif",
        fontWeight: 400,
        letterSpacing: '-0.01em',
      },
      h3: {
        fontFamily: "'Cormorant Garamond', serif",
        fontWeight: 400,
      },
      h4: {
        fontFamily: "'Satoshi', sans-serif",
        fontWeight: 700,
      },
      h5: {
        fontFamily: "'Satoshi', sans-serif",
        fontWeight: 500,
      },
      h6: {
        fontFamily: "'Satoshi', sans-serif",
        fontWeight: 700,
      },
      body1: {
        fontFamily: "'Satoshi', sans-serif",
        fontWeight: 400,
        lineHeight: 1.6,
      },
      body2: {
        fontFamily: "'Satoshi', sans-serif",
        fontWeight: 400,
        lineHeight: 1.5,
      },
      button: {
        fontFamily: "'Satoshi', sans-serif",
        fontWeight: 500,
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 0, // Sharp elegant borders
            padding: '12px 28px',
            transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            boxShadow: 'none',
            '&:hover': {
              boxShadow: 'none',
            },
          },
          contained: {
            backgroundColor: '#1E1E1E',
            color: '#FAF9F6',
            border: '1px solid #1E1E1E',
            '&:hover': {
              backgroundColor: '#FAF9F6',
              color: '#1E1E1E',
            },
          },
          outlined: {
            borderColor: '#E5E0DA',
            color: '#1E1E1E',
            '&:hover': {
              borderColor: '#1E1E1E',
              backgroundColor: 'rgba(30, 30, 30, 0.04)',
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 0,
            boxShadow: 'none',
            border: '1px solid #E5E0DA',
            backgroundColor: '#FFFFFF',
          },
        },
      },
      MuiDivider: {
        styleOverrides: {
          root: {
            borderColor: '#E5E0DA',
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: 0,
              '& fieldset': {
                borderColor: '#E5E0DA',
              },
              '&:hover fieldset': {
                borderColor: '#1E1E1E',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#3D4A3E',
              },
            },
          },
        },
      },
    },
  });

  return (
    <EmotionRegistry>
      <ThemeModeContext.Provider value={{ toggleTheme: () => {} }}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </ThemeModeContext.Provider>
    </EmotionRegistry>
  );
}
