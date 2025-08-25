"use client";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import CssBaseline from "@mui/material/CssBaseline";
import IconButton from "@mui/material/IconButton";
import { createTheme, ThemeProvider, useColorScheme } from "@mui/material/styles";
import React from "react";

// Create a base theme with both light and dark color schemes.
const getTheme = (mode: "light" | "dark") =>
	createTheme({
		cssVariables: true,
		colorSchemes: {
			light: {
				palette: {
					primary: { main: "#1976d2" },
					background: { default: "var(--background)", paper: "var(--background)" },
					text: { primary: "var(--foreground)" },
				},
			},
			dark: {
				palette: {
					primary: { main: "#90caf9" },
					background: { default: "var(--background)", paper: "var(--background)" },
					text: { primary: "var(--foreground)" },
				},
			},
		},
		defaultColorScheme: mode,
		typography: {
			fontFamily: "var(--font-open-sans), system-ui, sans-serif",
		},
	});

export const ColorModeToggle: React.FC = () => {
	const { mode, setMode } = useColorScheme();
	if (!mode) return null;
	return (
		<IconButton color="inherit" onClick={() => setMode(mode === "light" ? "dark" : "light")} aria-label="toggle color mode" size="small">
			{mode === "light" ? <DarkModeIcon fontSize="small" /> : <LightModeIcon fontSize="small" />}
		</IconButton>
	);
};

export const AppThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const { mode = "light" } = useColorScheme();
	const theme = React.useMemo(() => getTheme((mode as "light" | "dark") || "light"), [mode]);
	return (
		<ThemeProvider theme={theme}>
			<CssBaseline />
			{children}
		</ThemeProvider>
	);
};
