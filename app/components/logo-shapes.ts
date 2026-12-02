/**
 * Six procedural chrome logo shapes. One is picked per day (IST), so the
 * homepage logo changes automatically every day.
 *
 * Preview any shape with ?logo=1 … ?logo=6 in the URL.
 */
import * as THREE from "three";

export type LogoShape = {
	name: string;
	build: () => THREE.BufferGeometry;
};

/** Tube whose thickness can vary along the curve; open tubes get rounded ends. */
function variableTube(
	curve: THREE.Curve<THREE.Vector3>,
	radius: (t: number) => number,
	{ segments = 500, radial = 40, closed = false } = {},
) {
	const frames = curve.computeFrenetFrames(segments, closed);
	const positions: number[] = [];
	const uvs: number[] = [];
	const indices: number[] = [];
	const P = new THREE.Vector3();
	const n = new THREE.Vector3();

	for (let i = 0; i <= segments; i++) {
		const t = i / segments;
		curve.getPointAt(t, P);
		const N = frames.normals[i];
		const B = frames.binormals[i];
		const r = radius(t);
		for (let j = 0; j <= radial; j++) {
			const v = (j / radial) * Math.PI * 2;
			n.set(0, 0, 0)
				.addScaledVector(N, Math.cos(v))
				.addScaledVector(B, Math.sin(v));
			positions.push(P.x + r * n.x, P.y + r * n.y, P.z + r * n.z);
			uvs.push(t, j / radial);
		}
	}
	for (let i = 0; i < segments; i++) {
		for (let j = 0; j < radial; j++) {
			const a = i * (radial + 1) + j;
			const b = (i + 1) * (radial + 1) + j;
			indices.push(a, b, a + 1, b, b + 1, a + 1);
		}
	}
	const g = new THREE.BufferGeometry();
	g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
	g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
	g.setIndex(indices);
	g.computeVertexNormals();
	return g;
}

/** Rounded taper for open tubes: full thickness in the middle, closes smoothly at both ends. */
const cap = (t: number) => Math.pow(Math.sin(Math.PI * Math.min(Math.max(t, 0), 1)), 0.32);

class Param extends THREE.Curve<THREE.Vector3> {
	constructor(private fn: (a: number, out: THREE.Vector3) => THREE.Vector3) {
		super();
	}
	getPoint(t: number, out = new THREE.Vector3()) {
		return this.fn(t * Math.PI * 2, out);
	}
}

const spline = (pts: number[][], closed = false) =>
	new THREE.CatmullRomCurve3(
		pts.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
		closed,
		"centripetal",
	);

export const LOGO_SHAPES: LogoShape[] = [
	{
		name: "Loop",
		build: () =>
			variableTube(
				new Param((a, o) =>
					o.set(
						(Math.sin(a) + 2 * Math.sin(2 * a)) * 0.42,
						(Math.cos(a) - 2 * Math.cos(2 * a)) * 0.42,
						-Math.sin(3 * a) * 0.38,
					),
				),
				(t) => 0.12 + 0.04 * Math.sin(t * Math.PI * 6),
				{ closed: true },
			),
	},
	{
		name: "Flow",
		build: () =>
			variableTube(
				spline([
					[-0.35, -1.15, 0.35],
					[-0.95, -0.55, 0],
					[-1.1, 0.35, -0.25],
					[-0.55, 0.75, 0.2],
					[-0.05, 0.05, 0.35],
					[0.35, 1.2, -0.1],
					[0.95, 1.05, -0.3],
					[1.15, 0.2, 0],
					[0.75, -0.75, 0.3],
					[0.15, -1.05, 0.05],
					[-0.15, -0.6, -0.35],
				]),
				(t) => (0.09 + 0.07 * Math.sin(t * Math.PI * 3.2 + 0.6) ** 2 + 0.05 * Math.exp(-((t - 0.97) ** 2) / 0.002)) * cap(t),
			),
	},
	{
		name: "Infinity",
		build: () =>
			variableTube(
				new Param((a, o) => {
					const d = 1 + Math.sin(a) ** 2;
					return o.set((1.45 * Math.cos(a)) / d, (1.45 * Math.sin(a) * Math.cos(a)) / d + 0.0, Math.sin(2 * a) * 0.35 + Math.cos(a) * 0.15);
				}),
				(t) => 0.11 + 0.07 * Math.abs(Math.cos(t * Math.PI * 2)),
				{ closed: true },
			),
	},
	{
		name: "Knot",
		build: () =>
			variableTube(
				new Param((a, o) => {
					const p = 2,
						q = 5,
						r = 0.9 + 0.35 * Math.cos(q * a);
					return o.set(r * Math.cos(p * a), r * Math.sin(p * a), 0.35 * Math.sin(q * a));
				}),
				(t) => 0.075 + 0.025 * Math.sin(t * Math.PI * 10),
				{ segments: 900, closed: true },
			),
	},
	{
		name: "Coil",
		build: () =>
			variableTube(
				new Param((a, o) => {
					const t = a / (Math.PI * 2);
					const turns = 3.2;
					const ang = t * turns * Math.PI * 2;
					const rad = 0.55 + 0.45 * Math.sin(t * Math.PI);
					return o.set(rad * Math.cos(ang), (t - 0.5) * 2.4, rad * Math.sin(ang));
				}),
				(t) => (0.1 + 0.05 * Math.sin(t * Math.PI)) * cap(t),
			),
	},
	{
		name: "Bloom",
		build: () =>
			variableTube(
				new Param((a, o) => {
					const r = 0.95 + 0.38 * Math.cos(5 * a);
					return o.set(r * Math.cos(a), r * Math.sin(a), 0.32 * Math.sin(5 * a + 0.8));
				}),
				(t) => 0.1 + 0.05 * Math.cos(t * Math.PI * 10),
				{ closed: true },
			),
	},
];

const DAY_MS = 86_400_000;
const IST_OFFSET_MS = 5.5 * 3_600_000;

/** Same index for everyone during an Indian calendar day; rolls over at midnight IST. */
export function dailyIndex(count: number, now = Date.now()) {
	const day = Math.floor((now + IST_OFFSET_MS) / DAY_MS);
	return ((day % count) + count) % count;
}

/** Honour ?logo=N (1-based) for previewing, otherwise use today's shape. */
export function pickLogoIndex(count: number) {
	if (typeof window !== "undefined") {
		const q = Number(new URLSearchParams(window.location.search).get("logo"));
		if (Number.isInteger(q) && q >= 1 && q <= count) return q - 1;
	}
	return dailyIndex(count);
}
