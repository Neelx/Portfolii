"use client";
import { useEffect, useState } from "react";

type State =
	| { status: "loading" }
	| { status: "error" }
	| { status: "ready"; weeks: number[][]; total: number };

const level = (n: number) => {
	if (n === 0) return "bg-ink/10";
	if (n <= 2) return "bg-pink/35";
	if (n <= 4) return "bg-pink/60";
	if (n <= 7) return "bg-pink";
	return "bg-ink";
};

export function GitHubActivity({ username }: { username: string }) {
	const [state, setState] = useState<State>({ status: "loading" });

	useEffect(() => {
		fetch(`/api/github-contributions?username=${username}`)
			.then((r) => (r.ok ? r.json() : Promise.reject()))
			.then((d) => setState({ status: "ready", weeks: d.weeks, total: d.totalContributions }))
			.catch(() => setState({ status: "error" }));
	}, [username]);

	if (state.status === "error") {
		return (
			<a href={`https://github.com/${username}`} target="_blank" rel="noreferrer" className="label link-underline">
				View activity on GitHub ↗
			</a>
		);
	}

	const weeks =
		state.status === "ready" ? state.weeks : Array.from({ length: 53 }, () => Array(7).fill(0));

	return (
		<div>
			<div className="flex gap-[3px] overflow-x-auto pb-3">
				{weeks.map((w, i) => (
					<div key={i} className="flex flex-col gap-[3px] shrink-0">
						{w.map((c, j) => (
							<div
								key={j}
								title={`${c} contribution${c === 1 ? "" : "s"}`}
								className={`w-[11px] h-[11px] ${level(c)} ${state.status === "loading" ? "animate-pulse" : ""}`}
							/>
						))}
					</div>
				))}
			</div>
			<div className="flex justify-between label text-ink/60 mt-2">
				<span>{state.status === "ready" ? `${state.total} contributions / last 12 months` : "Loading…"}</span>
				<span>@{username}</span>
			</div>
		</div>
	);
}
