import { createTheme } from "@mui/material";

const getTheme = (mode) => {
  const isDark = mode === "dark";

  return createTheme({
    palette: {
      mode: mode,
      primary: { main: isDark ? "#ff7a1a" : "#ff6d00", contrastText: "#ffffff" },
      secondary: { main: isDark ? "#ff5252" : "#e53935" },
      success: { main: isDark ? "#7bc043" : "#51971a", contrastText: "#ffffff" },
      background: isDark
        ? { default: "#121212", paper: "#1e1e1e" }
        : { default: "#f5f5f5", paper: "#ffffff" },
    },
    shape: {
      borderRadius: 8,
    },
    typography: {
      fontFamily: "'Rubik', 'Segoe UI', Roboto, Arial, sans-serif",
      button: { textTransform: "none", fontWeight: 600 },
    },
  });
};

export default getTheme;
