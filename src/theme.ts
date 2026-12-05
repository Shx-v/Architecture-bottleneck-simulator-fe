import { createTheme } from '@mui/material/styles'

// Matches the app's original hand-rolled dark palette so the MUI migration
// doesn't change the look, just the implementation.
export const theme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#0f1115',
      paper: '#161920',
    },
    primary: {
      main: '#5b8def',
    },
    error: {
      main: '#ff6b6b',
    },
    warning: {
      main: '#f0a33c',
    },
    success: {
      main: '#4caf50',
    },
    text: {
      primary: '#e6e8eb',
      secondary: '#9aa1ac',
    },
    divider: '#2a2e37',
  },
  typography: {
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    fontSize: 13,
  },
  shape: {
    borderRadius: 6,
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  },
})
