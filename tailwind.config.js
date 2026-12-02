const defaultTheme = require("tailwindcss/defaultTheme");

/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ["./app/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			colors: {
				paper: "var(--paper)",
				pink: "var(--pink)",
				ink: "var(--ink)",
				leaf: "var(--leaf)",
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
