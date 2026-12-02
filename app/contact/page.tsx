import { SiteHeader } from "../components/site-header";
import { PixelCloud, PixelEdge, PixelFlower } from "../components/pixel";
import { site, socials } from "../data/site";

export const metadata = { title: "Contact" };

export default function ContactPage() {
	return (
		<main className="relative flex min-h-screen flex-col overflow-x-clip">
			<SiteHeader />
			<section className="relative flex-1 px-5 md:px-8 pt-32 pb-16">
				<PixelCloud className="float absolute left-[55%] top-28 w-24 md:w-40" />
				<PixelFlower className="spin-steps absolute right-[6%] top-[45%] w-20 md:w-32" />
				<p className="label mb-3">have a project, a role, or a gig in mind?</p>
				<a
					href={`mailto:${site.email}`}
					className="block font-pixel font-normal uppercase leading-[0.9] text-[17vw] md:text-[12vw] hover:text-pink transition-colors"
				>
					say hello!
				</a>
				<p className="body-caps mt-5 break-all">{site.email}</p>
			</section>

			<PixelEdge seed={19} />
			<ul className="bg-pink px-5 md:px-8 pb-12 pt-4 grid grid-cols-1 md:grid-cols-4 gap-4">
				{socials.map((s, i) => (
					<li key={s.label}>
						<a
							href={s.href}
							// email opens the mail app directly; a new tab would just sit blank
							{...(s.href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noreferrer" })}
							className="flex h-32 md:h-44 flex-col justify-between border-2 border-ink bg-paper p-5 shadow-[6px_6px_0_#111] transition-all hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[10px_10px_0_#111]"
						>
							<span className="label">{String(i + 1).padStart(2, "0")}</span>
							<span className="font-pixel text-3xl md:text-4xl">{s.label.toLowerCase()} ↗</span>
						</a>
					</li>
				))}
			</ul>
		</main>
	);
}
