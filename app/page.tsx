"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Suspense, useEffect, useRef, useState } from "react";
import { SiteHeader } from "./components/site-header";
import { Reveal } from "./components/reveal";
import { GitHubActivity } from "./components/github-activity";
import { PixelCloud, PixelEdge, PixelFlower, PixelIcon, type PixelIconName } from "./components/pixel";
import { LogoParamWatcher, useLogo } from "./components/use-logo";
import { featuredWorks } from "./data/featured-works";
import { experiences, shoutout, site, socials, stack } from "./data/site";

// WebGL only runs in the browser
const ChromeLogo = dynamic(() => import("./components/chrome-logo"), {
	ssr: false,
	loading: () => null,
});

const services: { icon: PixelIconName; title: string; body: string }[] = [
	{ icon: "eye", title: "interfaces", body: "Fast, polished front-ends in React, Next.js and Tailwind, with motion where it earns its place." },
	{ icon: "cloud", title: "backends", body: "APIs, data and infra: Spring Boot, Node, PostgreSQL, Prisma, Redis, Docker, AWS." },
	{ icon: "spark", title: "ai features", body: "AI-powered features woven into real products, not bolted on." },
	{ icon: "note", title: "after hours", body: "Tech house on repeat, and slowly learning to mix it myself. Total beginner, having fun." },
];

function LazyVideo({ src, poster }: { src: string; poster?: string }) {
	const ref = useRef<HTMLVideoElement>(null);
	const [load, setLoad] = useState(false);
	useEffect(() => {
		const v = ref.current;
		if (!v) return;
		const quiet =
			window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
			// @ts-ignore — Save-Data hint (Chrome/Android)
			navigator.connection?.saveData;
		// start downloading a little before the card scrolls into view
		const near = new IntersectionObserver(
			([e]) => {
				if (e.isIntersecting && !quiet) {
					setLoad(true);
					near.disconnect();
				}
			},
			{ rootMargin: "300px 0px" },
		);
		// only play while actually on screen
		const onScreen = new IntersectionObserver(
			([e]) => {
				if (e.isIntersecting) v.play().catch(() => {});
				else v.pause();
			},
			{ threshold: 0.25 },
		);
		near.observe(v);
		onScreen.observe(v);
		return () => {
			near.disconnect();
			onScreen.disconnect();
		};
	}, []);
	return (
		<video
			ref={ref}
			src={load ? src : undefined}
			poster={poster}
			muted
			loop
			playsInline
			autoPlay={load}
			preload="none"
			width={1280}
			height={832}
			className="h-full w-full object-cover"
		/>
	);
}

export default function Home() {
	const [revealed, setRevealed] = useState(false);
	const [playerOn, setPlayerOn] = useState(false);
	const tapTimer = useRef<ReturnType<typeof setTimeout>>();

	// Touch: a tap on the EE reveals the logo for a few seconds, then the letters come back.
	// Tapping anywhere else hides it straight away.
	const revealByTap = () => {
		setRevealed(true);
		clearTimeout(tapTimer.current);
		tapTimer.current = setTimeout(() => setRevealed(false), 2500);
	};
	useEffect(() => {
		const hide = (e: PointerEvent) => {
			if (e.pointerType === "mouse") return;
			if ((e.target as HTMLElement)?.closest?.("[data-ee]")) return;
			clearTimeout(tapTimer.current);
			setRevealed(false);
		};
		document.addEventListener("pointerdown", hide);
		return () => {
			document.removeEventListener("pointerdown", hide);
			clearTimeout(tapTimer.current);
		};
	}, []);
	// which logo is showing: one value shared by the 3D logo and its label
	const [logoParam, setLogoParam] = useState<string | null>(null);
	const logo = useLogo(logoParam);

	return (
		<main className="relative overflow-x-clip">
			<Suspense fallback={null}>
				<LogoParamWatcher onChange={setLogoParam} />
			</Suspense>
			<SiteHeader />

			{/* ───────────── HERO ───────────── */}
			<section className="relative flex min-h-[100svh] flex-col items-center justify-center px-5 md:px-8 pt-24 pb-28">
				<PixelCloud className="float absolute left-[6%] top-[22%] w-24 md:w-40" />
				<PixelCloud className="float-slow absolute right-[8%] top-[16%] w-20 md:w-32" />
				<PixelCloud className="float absolute left-[18%] bottom-[18%] w-16 md:w-24 hidden md:block" />
				<PixelFlower className="spin-steps absolute right-[6%] bottom-[22%] w-20 md:w-32" />

				<h1
					aria-label="Neelx"
					className="relative z-10 mt-[20vh] md:mt-[18vh] flex select-none items-center font-pixel font-normal uppercase leading-none tracking-[-0.02em] text-[31vw] md:text-[22vw]"
				>
					<span aria-hidden="true" className="relative z-10">N</span>
					<span
						aria-hidden="true"
						data-ee
						className="relative mx-[0.02em] inline-flex cursor-pointer"
						// mouse: reveal while hovering · touch/pen: tap to reveal briefly
						onPointerEnter={(e) => e.pointerType === "mouse" && setRevealed(true)}
						onPointerLeave={(e) => e.pointerType === "mouse" && setRevealed(false)}
						onPointerUp={(e) => e.pointerType !== "mouse" && revealByTap()}
					>
						{/* bigger than the EE and lifted up, so it rises out of the letters */}
						<ChromeLogo
							active={revealed}
							index={logo?.index ?? null}
							className="pointer-events-none absolute -inset-x-[45%] -top-[95%] -bottom-[4%] md:-inset-x-[32%] md:-top-[62%] md:-bottom-[2%] z-0"
						/>
						<span
							className={`pointer-events-none relative z-10 px-[0.04em] transition-opacity duration-300 ${
								revealed ? "opacity-15" : "opacity-100"
							}`}
						>
							EE
						</span>
					</span>
					<span aria-hidden="true" className="relative z-10">LX</span>
				</h1>

				<p className="relative z-10 mt-2 font-sans text-xl md:text-3xl font-medium uppercase tracking-tight">
					Fullstack developer
				</p>
				<Link href="/contact" className="btn-pixel relative z-10 mt-6">
					let&apos;s talk!
				</Link>

				<div className="absolute inset-x-0 bottom-6 flex items-end justify-between gap-6 px-5 md:px-8">
					<p className="body-caps max-w-[16rem]">
						Software engineer @ Eklogi.
						<br />
						Code, coffee, tech house.
					</p>
					<p className="label text-right max-w-[15rem]">
						logo of the day
						<br />
						<span className="text-pink">
							{logo ? `${String(logo.index + 1).padStart(2, "0")}/${String(logo.total).padStart(2, "0")} · ${logo.name}` : "loading…"}
						</span>
						<br />
						<span className="hidden md:inline">hover</span>
						<span className="md:hidden">tap</span> the ee ↻
						<br />
						<a href="#shoutout" className="link-underline">
							inspired by {shoutout.name.toLowerCase()} ✿
						</a>
					</p>
				</div>
			</section>

			{/* ───────────── INTRO + NUMBERS ───────────── */}
			<section className="relative px-5 md:px-8 py-20 md:py-28">
				<PixelFlower className="absolute left-[4%] md:left-[10%] top-6 w-20 md:w-28 opacity-90" />
				<Reveal className="relative mx-auto max-w-4xl">
					<p className="body-caps text-[15px] md:text-[17px] text-justify">
						I turn caffeine into commits, mockups into code, and deadlines into creative excuses. Right now I&apos;m a
						software engineer at Eklogi Consulting, building cloud-native full-stack applications on AWS. Before
						that I was the founding engineer at 20s Developers, laying the technical groundwork for products and the
						team behind them. I work across the whole stack, from Java and Spring Boot services to Next.js
						front-ends, and I care about interfaces that feel fast and the systems underneath that keep them that
						way.
					</p>
				</Reveal>
				<div className="mx-auto mt-16 grid max-w-5xl grid-cols-3 gap-4">
					{[
						[String(featuredWorks.length).padStart(2, "0"), "featured builds"],
						[String(experiences.length).padStart(2, "0"), "teams shipped with"],
						[String(stack.length).padStart(2, "0"), "tools in my stack"],
					].map(([n, l], i) => (
						<Reveal key={l} delay={i * 100}>
							<div className="font-pixel text-5xl md:text-7xl leading-none">{n}</div>
							<div className="body-caps mt-2 normal-case first-letter:uppercase text-xs md:text-sm">{l}</div>
						</Reveal>
					))}
				</div>
			</section>

			{/* ───────────── WORK (pink band) ───────────── */}
			<section id="work" className="relative">
				<PixelEdge seed={11} />
				<div className="bg-pink px-4 md:px-8 pb-16 md:pb-24 pt-6">
					<h2 className="text-center font-pixel text-2xl md:text-3xl mb-8">selected work</h2>
					<div className="grid-paper border-2 border-ink px-4 md:px-10 py-10 md:py-14">
						<div className="flex items-center justify-between label mb-10">
							<span>neelx.live</span>
							<span className="hidden md:inline">builds</span>
							<span className="hidden md:inline">2024 — 2026</span>
							<span>{String(featuredWorks.length).padStart(2, "0")} projects</span>
						</div>
						<div className="grid md:grid-cols-2 gap-x-8 gap-y-12">
							{featuredWorks.map((w, i) => {
								const href = w.websiteUrl || w.githubUrl;
								const Card = href ? "a" : "div";
								return (
									<Reveal key={w.name} delay={(i % 2) * 100}>
										<Card
											{...(href ? { href, target: "_blank", rel: "noopener noreferrer" } : {})}
											className="group block"
										>
											<div className="relative aspect-[16/10] overflow-hidden border-2 border-ink bg-white shadow-[6px_6px_0_#111] transition-all duration-150 group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:shadow-[10px_10px_0_#111]">
												<LazyVideo src={w.videoUrl} poster={w.posterUrl} />
												<span className="absolute left-0 top-0 bg-ink text-paper label px-2 py-1">
													{String(i + 1).padStart(2, "0")}
												</span>
												{href ? (
													<span className="absolute right-2 top-2 bg-pink label px-2 py-1 opacity-0 transition-opacity group-hover:opacity-100">
														visit ↗
													</span>
												) : null}
											</div>
											<h3 className="mt-5 font-pixel text-3xl md:text-4xl leading-none">{w.name}</h3>
											<p className="body-caps mt-3 max-w-md">{w.description.split(". ")[0]}.</p>
											<div className="mt-3 flex flex-wrap gap-2">
												{w.tags.map((t) => (
													<span key={t} className="label bg-ink text-paper px-2 py-1">
														{t}
													</span>
												))}
											</div>
										</Card>
									</Reveal>
								);
							})}
						</div>
					</div>
				</div>
				<PixelEdge flip seed={23} />
			</section>

			{/* ───────────── WHAT I DO ───────────── */}
			<section className="relative px-5 md:px-8 py-24 md:py-32">
				<PixelFlower className="absolute right-[3%] top-10 w-24 md:w-40" />
				<h2 className="font-pixel font-normal uppercase leading-none text-[15vw] md:text-[10vw]">what i do?</h2>
				<div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 items-start">
					{services.map((s, i) => (
						<Reveal key={s.title} delay={i * 90} className={i % 2 ? "md:mt-16" : ""}>
							<div className="bg-pink pixel-corners p-4 md:p-5 aspect-[4/5] flex flex-col justify-between">
								<span className="label">{s.title}</span>
								<PixelIcon name={s.icon} className="w-2/3 self-center text-ink" />
							</div>
							<p className="body-caps normal-case text-[13px] mt-3">{s.body}</p>
						</Reveal>
					))}
				</div>
			</section>

			{/* ───────────── STACK MARQUEE ───────────── */}
			<div className="overflow-hidden border-y-2 border-ink bg-ink py-3 text-paper" aria-label="Tech stack">
				<div className="marquee flex w-max gap-8 whitespace-nowrap font-pixel text-2xl md:text-4xl">
					{[...stack, ...stack].map((s, i) => (
						<span key={i} className="flex items-center gap-8">
							{s}
							<span className="text-pink">✿</span>
						</span>
					))}
				</div>
			</div>

			{/* ───────────── EXPERIENCE ───────────── */}
			<section id="experience" className="px-5 md:px-8 py-24 md:py-32">
				<h2 className="font-pixel font-normal uppercase leading-none text-[13vw] md:text-[8vw] mb-12">experience</h2>
				<ol className="border-t-2 border-ink">
					{experiences.map((e, i) => (
						<Reveal as="li" key={e.company} delay={i * 80}>
							<details
								className="group border-b-2 border-ink py-6 [&_summary::-webkit-details-marker]:hidden"
								open={i === 0}
							>
								<summary className="grid cursor-pointer list-none grid-cols-12 items-baseline gap-3">
									<span className="col-span-2 md:col-span-1 label">{String(i + 1).padStart(2, "0")}</span>
									<span className="col-span-10 md:col-span-5 font-pixel text-2xl md:text-4xl leading-none">
										{e.company}
									</span>
									<span className="col-span-6 col-start-3 md:col-start-auto md:col-span-3 body-caps">{e.role}</span>
									<span className="col-span-4 md:col-span-2 label">{e.period}</span>
									<span className="hidden md:block md:col-span-1 text-right font-pixel text-3xl leading-none transition-transform group-open:rotate-45">
										+
									</span>
								</summary>
								<div className="mt-5 grid grid-cols-12 gap-3">
									<p className="col-span-12 md:col-span-6 md:col-start-2 body-caps normal-case text-[14px] md:text-[15px]">
										{e.description}
									</p>
									<span className="col-span-12 md:col-span-3 label text-pink">{e.location}</span>
								</div>
							</details>
						</Reveal>
					))}
				</ol>

				<div className="mt-20">
					<GitHubActivity username={site.github} />
				</div>
			</section>

			{/* ───────────── CONTACT ───────────── */}
			{/* ───────────── SHOUT-OUT ───────────── */}
			<section id="shoutout" className="px-5 md:px-8 pb-24 md:pb-32">
				<Reveal className="relative mx-auto max-w-4xl border-2 border-ink bg-paper p-6 md:p-10 shadow-[8px_8px_0_#ef4f9f]">
					<PixelFlower className="spin-steps absolute -right-6 -top-8 w-16 md:w-24" />
					<div className="label mb-4 text-pink">shout-out ✿ now playing</div>
					<div className="grid md:grid-cols-[auto_1fr] gap-6 md:gap-10 items-start">
						<PixelIcon name="note" className="w-16 md:w-24 text-ink" />
						<div>
							<h2 className="font-pixel text-4xl md:text-6xl leading-none">{shoutout.name}</h2>
							<p className="body-caps normal-case text-[15px] md:text-[17px] mt-4 max-w-2xl">
								The chrome logos spinning behind my name are a love letter to {shoutout.name}. His FLOW
								visuals sparked the idea, and his tech house sets are on repeat while I build, and they got me started learning to mix. These
								shapes are my own take, made in tribute. If you haven&apos;t heard him yet, go fix that.
							</p>
							<a
								href={shoutout.href}
								target="_blank"
								rel="noreferrer"
								className="btn-pixel mt-6"
							>
								follow on spotify ↗
							</a>
						</div>
					</div>
					{/* Spotify preview player: only loaded when asked for, so it never stalls scrolling */}
					<div className="mt-8 border-2 border-ink bg-ink p-1 shadow-[4px_4px_0_#111]">
						{playerOn ? (
							<iframe
								title={`${shoutout.name} on Spotify`}
								src={`https://open.spotify.com/embed/${shoutout.spotifyEmbed}?utm_source=generator&theme=0`}
								width="100%"
								height="352"
								allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
								className="block w-full"
							/>
						) : (
							<button
								type="button"
								onClick={() => setPlayerOn(true)}
								className="group flex h-[120px] w-full items-center justify-center gap-4 text-paper"
							>
								<span className="flex h-12 w-12 items-center justify-center bg-pink text-ink font-pixel text-2xl transition-transform group-hover:scale-110">
									▶
								</span>
								<span className="font-pixel text-xl md:text-2xl">play {shoutout.name.split(" ")[0].toLowerCase()}&apos;s top tracks</span>
							</button>
						)}
					</div>
				</Reveal>
			</section>

			<footer id="contact" className="relative">
				<PixelEdge seed={41} />
				<div className="bg-pink px-5 md:px-8 pt-10 pb-8">
					<PixelFlower className="float pointer-events-none absolute right-[8%] top-24 z-0 hidden w-24 md:block md:w-36" />
					<p className="label mb-3">have a project, a role, or a gig in mind?</p>
					<a
						href={`mailto:${site.email}`}
						className="relative z-10 block font-pixel font-normal uppercase leading-[0.9] text-[15vw] md:text-[11vw] hover:text-paper transition-colors"
					>
						say hello!
					</a>
					<p className="body-caps mt-4 break-all">{site.email}</p>
					<div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
						{socials.map((s) => (
							<a
								key={s.label}
								href={s.href}
								// email opens the mail app directly; a new tab would just sit blank
								{...(s.href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noreferrer" })}
								className="border-2 border-ink bg-paper px-4 py-3 font-pixel text-xl shadow-[4px_4px_0_#111] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#111]"
							>
								{s.label.toLowerCase()} ↗
							</a>
						))}
					</div>
					<div className="mt-16 flex flex-col md:flex-row justify-between gap-2 label">
						<span>© {new Date().getFullYear()} neelx ✿ indraneel patil</span>
						<Link href="/about" className="link-underline w-fit">
							more about me →
						</Link>
						<span>built with next.js, three.js &amp; tailwind · logos inspired by {shoutout.name.toLowerCase()}</span>
					</div>
				</div>
			</footer>
		</main>
	);
}
