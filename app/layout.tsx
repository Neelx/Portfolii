import "@fontsource-variable/inter-tight";
import "@fontsource/pixelify-sans/400.css";
import "@fontsource/pixelify-sans/500.css";
import "@fontsource/pixelify-sans/700.css";
import "@fontsource/silkscreen/400.css";
import "../global.css";
import { Metadata } from "next";

export const metadata: Metadata = {
	metadataBase: new URL("https://www.neelx.live"),
	title: {
		default: "Neelx — Indraneel Patil",
		template: "%s — Neelx",
	},
	description:
		"Indraneel Patil (Neelx) — fullstack developer building fast, polished web products with Next.js, TypeScript and AI.",
	viewport: {
		width: "device-width",
		initialScale: 1,
	},
	themeColor: "#ef4f9f",
	openGraph: {
		title: "Neelx — Indraneel Patil",
		description: "Fullstack developer building fast, polished web products.",
		url: "https://www.neelx.live",
		siteName: "neelx.live",
		images: [{ url: "/og.png", width: 1920, height: 1080 }],
		locale: "en-US",
		type: "website",
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
	twitter: {
		title: "Neelx — Indraneel Patil",
		card: "summary_large_image",
	},
	icons: {
		icon: [
			{ url: "/favicon.ico", sizes: "any" },
			{ url: "/favicon.png", type: "image/png" },
		],
		apple: "/apple-icon.png",
	},
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<body className="grid-paper min-h-screen font-sans text-ink antialiased">{children}</body>
		</html>
	);
}
