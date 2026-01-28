export type FeaturedWork = {
	name: string;
	description: string;
	videoUrl: string;
	githubUrl?: string;
	websiteUrl?: string;
	tags: string[];
	href?: string;
};

export const featuredWorks: FeaturedWork[] = [
	{
		name: "Alegria",
		description:
			"A modern college festival website for Alegria 2025. Features event listings, competition registrations, concert ticketing, and real-time updates.",
		videoUrl: "/videos/alegria.mov",
		websiteUrl: "https://alegria-2025.vercel.app/",
		tags: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
	},
	{
		name: "Tradeee",
		description:
			"Trading Platform for Stocks, Crypto, and Forex. Real-time market data, advanced charting tools, and seamless order execution in one app.",
		videoUrl: "/videos/tradeee.mov",
		websiteUrl: "https://trade-sim-puce.vercel.app/",
		tags: ["Next.js", "Tailwind", "NodeJs"],
		href: "/projects/envshare",
	},
	{
		name: "Lakshya Health",
		description:
			"AI-powered analytics platform for healthcare providers. Monitor patient data, predict health trends, and optimize care with real-time insights.",
		videoUrl: "/videos/lakshya.mov",
		tags: ["React", "Python", "AI"],
		href: "/projects/highstorm",
	},
	{
		name: "LensLove",
		description:
			"Chatting application to discover your feelings through AI-generated images. Share your emotions visually and connect with others on a deeper level.",
		videoUrl: "/videos/lenslove.mov",
		githubUrl: "https://github.com/Neelx/unkey",
		websiteUrl: "https://lenslove.vercel.app/",
		tags: ["Next.js", "TypeScript", "Tailwind", "API"],
		href: "/projects/unkey",
	},
];
