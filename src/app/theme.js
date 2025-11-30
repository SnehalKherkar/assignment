
"use client";
import { createTheme } from "@mui/material/styles";

export function getTheme(mode = "light") {
  return createTheme({
    palette: {
      mode,
      primary: { main: "#1976d2" },
      secondary: { main: "#ff6f00" }
    },
    shape: { borderRadius: 12 },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            transition: "all .25s ease",
            "&:hover": { transform: "translateY(-4px)", boxShadow: "0 8px 30px rgba(0,0,0,0.12)" }
          }
        }
      }
    }
  });
}
