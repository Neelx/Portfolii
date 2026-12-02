import Link from "next/link";
import { SiteHeader } from "../components/site-header";
import { PixelCloud, PixelEdge, PixelFlower } from "../components/pixel";
import { site, stack } from "../data/site";

export const metadata = { title: "About" };

const Hl = ({ children }: { children: React.ReactNode }) => (
	<span className="bg-pink px-1 text-ink">{children}</span>
);

export default function AboutPage() {
	return (
		<main className="relative min-h-screen overflow-x-clip">
			<SiteHeader />
			<section className="relative px-5 md:px-8 pt-32 pb-16">
				<PixelCloud className="float absolute right-[8%] top-28 w-24 md:w-36" />
				<PixelFlower className="spin-steps absolute right-[22%] top-[52%] w-16 md:w-24 hidden md:block" />
				<h1 className="font-pixel font-normal uppercase leading-none text-[18vw] md:text-[12vw]">who am i?</h1>

				<div className="mt-12 grid md:grid-cols-12 gap-10">
					<div className="md:col-span-3 space-y-1 label">
						<div>{site.fullName}</div>
						<div>{site.role}</div>
						<div>{site.location}</div>
						<div>b.tech computer engg.</div>
						<div>pillai college of engineering</div>
					</div>

					<div className="md:col-span-8 space-y-6 font-sans text-base md:text-lg leading-relaxed">
						<p>
							I&apos;m a <Hl>full-stack developer</Hl> focused on high-impact, scalable web applications with
							Next.js, TypeScript and AI-powered features. I like clean, performant systems that balance thoughtful
							design with solid engineering: responsive interfaces, robust APIs, and real-time, intelligent product
							features.
						</p>
						<p>
							I hold a <Hl>B.Tech in Computer Engineering</Hl> from Pillai College of Engineering, and since then
							I&apos;ve worked across modern web tech through products, freelancing and constant experimentation.
						</p>
						<p>
							My work spans the full lifecycle: intuitive UIs and client state, scalable APIs, and AI integrations,
							mostly in React, Next.js (App Router &amp; Server Actions), TypeScript and Node.js. On the backend I
							reach for Java and Spring Boot, PostgreSQL, Prisma, Redis and Docker on AWS; for UI, Tailwind and motion.
						</p>
						<p>
							I&apos;m most curious about where <Hl>AI meets the web</Hl>, and I&apos;m happiest launching something
							from scratch, scaling what exists, or untangling a hard problem into something simple.
						</p>

						<div className="flex flex-wrap gap-2 pt-4">
							{stack.map((t) => (
								<span key={t} className="label bg-ink text-paper px-2 py-1">
									{t}
								</span>
							))}
						</div>

						<div className="flex flex-wrap gap-5 pt-6">
							<Link href="/contact" className="btn-pixel">
								get in touch
							</Link>
							<Link
								href="/#work"
								className="inline-block border-2 border-ink bg-paper px-5 py-2 font-pixel text-lg shadow-[4px_4px_0_#111]"
							>
								see my work
							</Link>
							<a
								href={site.resume}
								target="_blank"
								rel="noreferrer"
								className="inline-block border-2 border-ink bg-paper px-5 py-2 font-pixel text-lg shadow-[4px_4px_0_#111]"
							>
								resume ↗
							</a>
						</div>
					</div>
				</div>
			</section>
			<PixelEdge seed={5} />
			<div className="bg-pink h-16" />
		</main>
	);
}
