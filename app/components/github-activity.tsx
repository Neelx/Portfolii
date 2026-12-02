"use client";
import { useEffect, useState } from "react";

type State =
	| { status: "loading" }
	| { status: "error" }
	| { status: "ready"; weeks: number[][]; total: number };

const level = (n: number) => {
	if (n === 0) return "bg-ink/[0.07]";
	if (n <= 2) return "bg-pink/35";
	if (n <= 4) return "bg-pink/60";
	if (n <= 7) return "bg-pink";
	return "bg-ink";
};

const LEGEND = [0, 2, 4, 7, 8];

export function GitHubActivity({ username }: { username: string }) {
	const [state, setState] = useState<State>({ status: "loading" });

	useEffect(() => {
		fetch(`/api/github-contributions?username=${username}`)
			.then((r) => (r.ok ? r.json() : Promise.reject()))
			.then((d) => setState({ status: "ready", weeks: d.weeks, total: d.totalContributions }))
			.catch(() => setState({ status: "error" }));
	}, [username]);

	const weeks =
		state.status === "ready" ? state.weeks : Array.from({ length: 53 }, () => Array(7).fill(0));

	return (
		<div className="mx-auto max-w-4xl border-2 border-ink bg-paper p-6 md:p-8 shadow-[8px_8px_0_#111]">
			{/* header: big pixel total + profile link */}
			<div className="flex items-end justify-between gap-6">
				<div>
					<div className="label mb-3 text-pink">github activity</div>
					<div className="flex items-baseline gap-3">
						<span className="font-pixel text-5xl md:text-6xl leading-none">
							{state.status === "ready" ? state.total : "···"}
						</span>
						<span className="body-caps normal-case text-sm">contributions in the last year</span>
					</div>
				</div>
				<a
					href={`https://github.com/${username}`}
					target="_blank"
					rel="noreferrer"
					className="label link-underline shrink-0"
				>
					@{username.toLowerCase()} ↗
				</a>
			</div>

			{/* graph: compact fixed squares, scrolls sideways on small phones */}
			<div className="mt-6 overflow-x-auto pb-2">
				<div className="mx-auto flex w-fit gap-[3px]">
					{weeks.map((w, i) => (
						<div key={i} className="flex shrink-0 flex-col gap-[3px]">
							{w.map((c, j) => (
								<div
									key={j}
									title={`${c} contribution${c === 1 ? "" : "s"}`}
									className={`h-[10px] w-[10px] md:h-[11px] md:w-[11px] ${level(c)} ${
										state.status === "loading" ? "animate-pulse" : ""
									}`}
								/>
							))}
						</div>
					))}
				</div>
			</div>

			{/* legend */}
			<div className="mt-3 flex items-center justify-end gap-2 label text-ink/60">
				<span>less</span>
				{LEGEND.map((n) => (
					<span key={n} className={`inline-block h-[10px] w-[10px] ${level(n)}`} />
				))}
				<span>more</span>
			</div>

			{state.status === "error" ? (
				<p className="label mt-3 text-ink/60">couldn&apos;t load right now, see it on github ↗</p>
			) : null}
		</div>
	);
}
