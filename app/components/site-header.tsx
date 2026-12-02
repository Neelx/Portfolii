"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
	{ label: "work", href: "/#work" },
	{ label: "experience", href: "/#experience" },
	{ label: "about", href: "/about" },
	{ label: "contact", href: "/contact" },
];

export function SiteHeader() {
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 40);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	return (
		<header
			className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
				scrolled ? "bg-paper/90 backdrop-blur-sm border-b-2 border-ink" : "bg-transparent"
			}`}
		>
			<div className="flex items-center justify-between gap-4 px-5 md:px-8 py-4">
				<Link href="/" className="font-pixel text-xl leading-none">
					neelx<span className="text-pink">.</span>live
				</Link>
				<nav className="flex gap-4 md:gap-14 font-pixelsm text-[11px] md:text-xs lowercase">
					{links.map((l) => (
						<Link
							key={l.href}
							href={l.href}
							className={`link-underline ${l.label === "experience" ? "hidden sm:inline" : ""}`}
						>
							{l.label}
						</Link>
					))}
				</nav>
			</div>
		</header>
	);
}
