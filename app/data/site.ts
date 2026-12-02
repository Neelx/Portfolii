export const site = {
	name: "Neelx",
	fullName: "Indraneel Patil",
	role: "Fullstack Developer",
	location: "Mumbai, IN",
	email: "indraneelpatil78@gmail.com",
	resume:
		"https://drive.google.com/file/d/16kf1hdFhzVKZEk7e6pBShaXwNfDw7QN-/view?usp=sharing",
	github: "Neelx",
};

export const socials = [
	{ label: "GitHub", href: "https://github.com/Neelx" },
	{ label: "LinkedIn", href: "https://www.linkedin.com/in/indraneel-patil-71a9a526a/" },
	{ label: "Email", href: `mailto:${site.email}` },
	{ label: "Resume", href: site.resume },
];

export const experiences = [
	{
		company: "Eklogi Consulting LLP",
		role: "Software Engineer",
		period: "Aug 2026 — Present",
		location: "Full-time",
		description:
			"Building cloud-native full-stack applications on AWS.",
	},
	{
		company: "20s Developers",
		role: "Founding Engineer",
		period: "Apr 2025 — May 2026",
		location: "Remote",
		description:
			"Led product development and helped lay the groundwork for the engineering culture. Managed the web team, worked directly with clients on tailored solutions, and drove key technical and product decisions.",
	},
	{
		company: "Alegria — The Festival of Joy",
		role: "Web Developer",
		period: "Nov 2024 — Mar 2025",
		location: "Hybrid",
		description:
			"Led the Alegria 2025 website: event discovery, competition registration and real-time concert ticketing, with payment gateways, interactive games, live winner tracking and college-wise analytics, holding up under festival-scale traffic.",
	},
];

export const communities = [
	"Member, Superteam India",
	"Designer, PDF Mumbai (#1 Global)",
];

export const stack = [
	// backend
	"Java",
	"Spring Boot",
	"Node.js",
	"TypeScript",
	// cloud & infra
	"AWS",
	"Docker",
	"Nginx",
	// data
	"PostgreSQL",
	"Redis",
	"Prisma",
	// frontend
	"Next.js",
	"React",
	"Tailwind",
];

/** Credit for the artist whose visuals inspired the chrome logos. */
export const shoutout = {
	name: "Franky Rizardo",
	href: "https://open.spotify.com/artist/2UgphhGSlC9QWgaZWUOCkl",
	// Spotify's embedded player: his top tracks with 30-second previews.
	// To feature one song instead, use "track/<id>" from a Spotify "Share → Copy link".
	spotifyEmbed: "artist/2UgphhGSlC9QWgaZWUOCkl",
};
