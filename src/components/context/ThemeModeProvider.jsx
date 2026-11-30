import { createContext, useEffect, useState } from "react";
import { ThemeProvider } from "@mui/material";
import getTheme from "c:/Users/idanm/OneDrive/Desktop/Frontend/Ecommerce/src/theme";

const ThemeModeContext = createContext({});

export const ThemeModeProvider = ({ children }) => {
  const [mode, setMode] = useState("dark");

  useEffect(() => {
    document.body.dataset.theme = mode;
  }, [mode]);

  const toggleMode = () => {
    setMode(mode === "dark" ? "light" : "dark");
  };

  return (
    <ThemeModeContext.Provider value={{ mode, toggleMode }}>
      <ThemeProvider theme={getTheme(mode)}>{children}</ThemeProvider>
    </ThemeModeContext.Provider>
  );
};

export default ThemeModeContext;
