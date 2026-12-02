/**
 * Lightweight logo info (no three.js), safe to use anywhere on the page.
 * The actual 3D shapes live in ./logo-shapes.ts, in the same order as LOGO_NAMES.
 */
export const LOGO_NAMES = ["Loop", "Flow", "Infinity", "Knot", "Coil", "Bloom"] as const;

export const LOGO_MODEL_URL = "/models/logo.glb";

const DAY_MS = 86_400_000;
const IST_OFFSET_MS = 5.5 * 3_600_000;

/** Same index for everyone during an Indian calendar day; rolls over at midnight IST. */
export function dailyIndex(count: number, now = Date.now()) {
	const day = Math.floor((now + IST_OFFSET_MS) / DAY_MS);
	return ((day % count) + count) % count;
}

/** Milliseconds until the next midnight in India (when the logo of the day changes). */
export function msUntilNextISTMidnight(now = Date.now()) {
	return DAY_MS - ((now + IST_OFFSET_MS) % DAY_MS);
}
