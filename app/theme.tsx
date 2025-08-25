"use client";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import CssBaseline from "@mui/material/CssBaseline";
import IconButton from "@mui/material/IconButton";
import { createTheme, ThemeProvider, useColorScheme } from "@mui/material/styles";
import React from "react";

// Single static theme; MUI handles mode switching via CSS vars without recreating theme.
const theme = createTheme({
	cssVariables: { colorSchemeSelector: "class" },
	colorSchemes: {
		light: {
			palette: {
				primary: { main: "#1976d2" },
				background: { default: "#ffffff", paper: "#ffffff" },
				text: { primary: "#171717" },
			},
		},
		dark: {
			palette: {
				primary: { main: "#90caf9" },
				background: { default: "#0a0a0a", paper: "#0a0a0a" },
				text: { primary: "#ededed" },
			},
		},
	},
	defaultColorScheme: "light",
	typography: {
		fontFamily: "var(--font-open-sans), system-ui, sans-serif",
	},
});

export const ColorModeToggle: React.FC = () => {
	const [mounted, setMounted] = React.useState(false);
	React.useEffect(() => setMounted(true), []);
	const { mode, setMode } = useColorScheme();
	if (!mounted || !mode) return null;
	return (
		<IconButton color="inherit" onClick={() => setMode(mode === "light" ? "dark" : "light")} aria-label="toggle color mode" size="small">
			{mode === "light" ? <DarkModeIcon fontSize="small" /> : <LightModeIcon fontSize="small" />}
		</IconButton>
	);
};

export const AppThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => (
	<ThemeProvider theme={theme}>
		<CssBaseline />
		{children}
	</ThemeProvider>
);
