"use client";
/**
 * Single source of truth for "which chrome logo is showing".
 * The hero label and the 3D logo both read from this, so they can never disagree.
 *
 * - ?logo=N in the URL (1-based) previews a specific shape, and reacts to URL
 *   changes without a reload (back/forward, client-side navigation)
 * - otherwise today's shape, which switches live at midnight IST
 * - if /models/logo.glb exists, it joins the rotation as the last shape
 */
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { LOGO_MODEL_URL, LOGO_NAMES, dailyIndex, msUntilNextISTMidnight } from "./logo-meta";

export { LOGO_MODEL_URL };

export type LogoInfo = { index: number; total: number; name: string };

/** Reports the ?logo= value. Lives in its own <Suspense> so the rest of the page stays static. */
export function LogoParamWatcher({ onChange }: { onChange: (value: string | null) => void }) {
	const params = useSearchParams();
	const value = params?.get("logo") ?? null;
	useEffect(() => onChange(value), [value, onChange]);
	return null;
}

export function useLogo(param: string | null): LogoInfo | null {
	const [hasModel, setHasModel] = useState<boolean | null>(null);
	const [day, setDay] = useState<number | null>(null);

	// does a custom Blender logo exist?
	useEffect(() => {
		let alive = true;
		fetch(LOGO_MODEL_URL, { method: "HEAD" })
			.then((r) => alive && setHasModel(r.ok && !(r.headers.get("content-type") || "").includes("text/html")))
			.catch(() => alive && setHasModel(false));
		return () => {
			alive = false;
		};
	}, []);

	// today's date (client only), refreshed right after midnight IST
	useEffect(() => {
		let timer: ReturnType<typeof setTimeout>;
		const tick = () => {
			setDay(Date.now());
			timer = setTimeout(tick, msUntilNextISTMidnight() + 1000);
		};
		tick();
		return () => clearTimeout(timer);
	}, []);

	return useMemo(() => {
		if (hasModel === null || day === null) return null;
		const total = LOGO_NAMES.length + (hasModel ? 1 : 0);
		const q = Number(param);
		const index = Number.isInteger(q) && q >= 1 && q <= total ? q - 1 : dailyIndex(total, day);
		const name = index < LOGO_NAMES.length ? LOGO_NAMES[index] : "Signature";
		return { index, total, name };
	}, [hasModel, day, param]);
}
