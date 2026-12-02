const defaultTheme = require("tailwindcss/defaultTheme");

/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ["./app/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			colors: {
				// rgb channels so Tailwind's /opacity modifiers work (bg-pink/40 etc.)
				paper: "rgb(var(--paper-rgb) / <alpha-value>)",
				pink: "rgb(var(--pink-rgb) / <alpha-value>)",
				ink: "rgb(var(--ink-rgb) / <alpha-value>)",
				leaf: "rgb(var(--leaf-rgb) / <alpha-value>)",
			},
			fontFamily: {
				sans: ['"Inter Tight Variable"', ...defaultTheme.fontFamily.sans],
				display: ['"Pixelify Sans"', ...defaultTheme.fontFamily.sans],
				pixel: ['"Pixelify Sans"', ...defaultTheme.fontFamily.sans],
				pixelsm: ["Silkscreen", ...defaultTheme.fontFamily.mono],
			},
		},
	},
	plugins: [],
};
