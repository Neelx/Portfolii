import type { NextApiRequest, NextApiResponse } from "next";

/**
 * Real GitHub contribution graph, no token needed.
 * Reads the public calendar GitHub renders on every profile
 * (github.com/users/<name>/contributions) and turns it into weeks × 7 days.
 * Cached at the edge for an hour, so GitHub is hit at most ~24 times a day.
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
	if (req.method !== "GET") return res.status(405).json({ message: "Method not allowed" });

	const { username } = req.query;
	if (!username || typeof username !== "string" || !/^[a-z\d-]{1,39}$/i.test(username)) {
		return res.status(400).json({ message: "Valid username is required" });
	}

	try {
		const r = await fetch(`https://github.com/users/${username}/contributions`, {
			headers: { "User-Agent": "neelx.live" },
		});
		if (!r.ok) throw new Error(`GitHub responded ${r.status}`);
		const html = await r.text();

		// cell id "contribution-day-component-<weekday>-<week>" → tooltip "N contributions on …"
		const counts = new Map<string, number>();
		const tip = /for="contribution-day-component-(\d+)-(\d+)"[^>]*>\s*(No|\d+) contributions?/g;
		for (let m; (m = tip.exec(html)); ) {
			counts.set(`${m[1]}-${m[2]}`, m[3] === "No" ? 0 : Number(m[3]));
		}
		if (counts.size === 0) throw new Error("Could not read contribution calendar");

		let lastWeek = 0;
		counts.forEach((_, key) => {
			lastWeek = Math.max(lastWeek, Number(key.split("-")[1]));
		});

		const weeks: number[][] = [];
		let total = 0;
		for (let w = 0; w <= lastWeek; w++) {
			const days: number[] = [];
			for (let d = 0; d < 7; d++) {
				const c = counts.get(`${d}-${w}`);
				if (c === undefined) continue; // days after today in the current week
				days.push(c);
				total += c;
			}
			if (days.length) weeks.push(days);
		}

		res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
		return res.status(200).json({ weeks, totalContributions: total });
	} catch (error) {
		console.error("Error fetching GitHub contributions:", error);
		return res.status(502).json({
			message: "Failed to fetch GitHub contributions",
			error: error instanceof Error ? error.message : "Unknown error",
		});
	}
}
