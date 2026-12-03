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
				<PixelCloud className="float pointer-events-none absolute right-[5%] top-16 z-0 w-16 md:right-[8%] md:top-28 md:w-36" />
				<PixelFlower className="spin-steps absolute right-[4%] top-[34%] w-16 md:w-20 hidden xl:block" />
				<h1 className="relative z-10 font-pixel font-normal uppercase leading-none text-[18vw] md:text-[12vw]">who am i?</h1>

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
							I&apos;m a <Hl>full-stack developer</Hl> who builds scalable web applications end to end: Spring
							Boot and Node.js services, PostgreSQL and Redis underneath, fast Next.js front-ends on top, all
							running on AWS. I like clean, performant systems where thoughtful design meets solid engineering.
						</p>
						<p>
							Right now I&apos;m a <Hl>software engineer at Eklogi Consulting</Hl>, building cloud-native
							full-stack applications for clients. Before that I was the founding engineer at 20s Developers,
							where I led the web team, worked directly with clients and helped set the technical direction for
							our products.
						</p>
						<p>
							On the backend I work with Java and Spring Boot, Node.js and TypeScript, with PostgreSQL, Prisma and
							Redis for data. I ship with Docker and Nginx on AWS, and on the front end I build with React,
							Next.js and Tailwind.
						</p>
						<p>
							I hold a <Hl>B.Tech in Computer Engineering</Hl> from Pillai College of Engineering. I&apos;m
							happiest launching something from scratch, scaling what already exists, or untangling a hard problem
							into something simple, and I&apos;m curious about where AI meets the web.
						</p>
						<p>
							Off the clock it&apos;s tech house on repeat, and I&apos;m slowly learning to mix it myself. Total
							beginner, having fun.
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
