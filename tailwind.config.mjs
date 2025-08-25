import plugin from "tailwindcss/plugin";

const config = {
	content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			fontFamily: {
				sans: [
					"var(--font-open-sans)",
					"system-ui",
					"-apple-system",
					"BlinkMacSystemFont",
					'"Segoe UI"',
					"Roboto",
					"Oxygen",
					"Ubuntu",
					"Cantarell",
					"sans-serif",
				],
			},
			colors: {
				primary: "var(--mui-palette-primary-main)",
				"primary-contrast": "var(--mui-palette-primary-contrastText)",
				background: "var(--background)",
				foreground: "var(--foreground)",
			},
		},
	},
	plugins: [
		// Bridge a small set of MUI palette CSS variables to utility classes.
		plugin(function ({ addUtilities }) {
			addUtilities({
				".bg-primary": { backgroundColor: "var(--mui-palette-primary-main)" },
				".text-primary": { color: "var(--mui-palette-primary-main)" },
				".text-foreground": { color: "var(--foreground)" },
				".bg-app": { backgroundColor: "var(--background)" },
			});
		}),
	],
};

export default config;
