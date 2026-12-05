
import { createTheme } from "@mui/material/styles";

const muiTheme = createTheme({
  cssVariables: true,

  palette: {
    mode: "light",

    primary: {
      main: "#2563EB",
      light: "#E0F2FE",
      dark: "#1D4ED8",
      contrastText: "#FFFFFF",
    },

    secondary: {
      main: "#0D9488",
      light: "#F0FDFA",
      dark: "#0F766E",
      contrastText: "#FFFFFF",
    },

    background: {
      default: "#F8FAFC",
      paper: "#FFFFFF",
    },

    text: {
      primary: "#102A43",
      secondary: "#64748B",
    },

    divider: "#E2E8F0",

    success: { main: "#16A34A" },
    warning: { main: "#D97706" },
    error: { main: "#DC2626" },
    info: { main: "#2563EB" },
  },

  typography: {
    fontFamily: "var(--wl-font-english, 'Inter', sans-serif)",

    h1: { fontWeight: 800 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 700 },

    button: {
      fontWeight: 600,
      textTransform: "none",
    },
  },

  shape: {
    borderRadius: 12,
  },

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          textTransform: "none",
          fontWeight: 600,
          boxShadow: "none",
          transition: "all 0.2s ease",
        },
        contained: {
          "&:hover": {
            boxShadow: "0 4px 12px rgba(37, 99, 235, 0.15)",
          },
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          border: "1px solid #E2E8F0",
          boxShadow: "0 1px 3px rgba(16, 42, 67, 0.06)",
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
  },
});

export default muiTheme;
