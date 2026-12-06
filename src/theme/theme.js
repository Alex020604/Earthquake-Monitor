import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    primary: { main: '#C62828', dark: '#7D1717', contrastText: '#FFFFFF' },
    text: { primary: '#1A1A1A', secondary: '#555555' },
    background: { default: '#FFFFFF', paper: '#FFFFFF' },
    divider: '#E0E0E0',
  },
  shape: { borderRadius: 0 },
  typography: {
    fontFamily: '"Inter", "Helvetica", "Arial", sans-serif',
    h1: { fontSize: '1.75rem', fontWeight: 700 },
    h2: { fontSize: '1.25rem', fontWeight: 700 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiButton: { defaultProps: { disableElevation: true } },
  },
})

export default theme