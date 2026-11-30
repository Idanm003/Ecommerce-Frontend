import { createTheme } from "@mui/material";

const getTheme = (mode) => {
  const isDark = mode === "dark";

  return createTheme({
    palette: {
      mode: mode,
      primary: { main: isDark ? "#22d3ee" : "#0e7490" },
      secondary: { main: isDark ? "#a855f7" : "#7c3aed" },
      background: isDark
        ? { default: "#0b0d12", paper: "#151a23" }
        : { default: "#f4f6fb", paper: "#ffffff" },
    },
    typography: {
      button: { textTransform: "none", fontWeight: 600 },
    },
  });
};

export default getTheme;
