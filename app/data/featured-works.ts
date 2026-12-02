export type FeaturedWork = {
	name: string;
	description: string;
	videoUrl: string;
	posterUrl?: string;
	githubUrl?: string;
	websiteUrl?: string;
	tags: string[];
};

export const featuredWorks: FeaturedWork[] = [
	{
		name: "Alegria",
		description:
			"A modern college festival website for Alegria 2025. Features event listings, competition registrations, concert ticketing, and real-time updates.",
		videoUrl: "/videos/web/alegria.mp4",
		posterUrl: "/videos/web/alegria.jpg",
		websiteUrl: "https://alegria-2025.vercel.app/",
		tags: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
	},
	{
		name: "LyfeSync",
		description:
			"Master your daily life with an all-in-one platform. Seamlessly manage tasks, track expenses, organize files, schedule events, and get AI-powered assistance—all designed to sync with your lifestyle.",
		videoUrl: "/videos/web/LyfeSync.mp4",
		posterUrl: "/videos/web/LyfeSync.jpg",
		websiteUrl: "https://lyfesync.drasticcoder.in",
		tags: ["Next.js", "Cloudinary", "Redis"],
	},
	{
		name: "Lakshya Health",
		description:
			"AI-powered analytics platform for healthcare providers. Monitor patient data, predict health trends, and optimize care with real-time insights.",
		videoUrl: "/videos/web/lakshya.mp4",
		posterUrl: "/videos/web/lakshya.jpg",
		tags: ["React", "Python", "AI"],
	},
	{
		name: "Tradeee",
		description:
			"Trading Platform for Stocks, Crypto, and Forex. Real-time market data, advanced charting tools, and seamless order execution in one app.",
		videoUrl: "/videos/web/tradeee.mp4",
		posterUrl: "/videos/web/tradeee.jpg",
		websiteUrl: "https://trade-sim-puce.vercel.app/",
		tags: ["Next.js", "Tailwind", "NodeJs"],
	},
];
