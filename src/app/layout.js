
"use client";
import React, { useState, useMemo } from "react";
import "./globals.css";
import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline, IconButton } from "@mui/material";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import { getTheme } from "./theme";

export default function RootLayout({ children }) {
  const [mode, setMode] = useState("light");
  const theme = useMemo(()=> getTheme(mode), [mode]);

  return (
    <html lang="en">
      <body>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: 12, borderBottom: "1px solid #eee" }}>
            <h1 style={{ margin: 0 }}>Real Estate</h1>
            <IconButton onClick={() => setMode(prev => prev === "light" ? "dark" : "light")}>
              {mode === "light" ? <Brightness4Icon /> : <Brightness7Icon />}
            </IconButton>
          </header>
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
