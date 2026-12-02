/** Small pixel-art building blocks: flowers, clouds, icons and jagged band edges. */
import { useMemo } from "react";

type Px = [number, number];

function PixelSvg({
	pixels,
	size,
	className,
	fill = "currentColor",
	title,
}: {
	pixels: Px[];
	size: number;
	className?: string;
	fill?: string;
	title?: string;
}) {
	return (
		<svg
			viewBox={`0 0 ${size} ${size}`}
			className={className}
			shapeRendering="crispEdges"
			aria-hidden={title ? undefined : true}
			role={title ? "img" : undefined}
		>
			{title ? <title>{title}</title> : null}
			{pixels.map(([x, y]) => (
				<rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={fill} />
			))}
		</svg>
	);
}

/** Outline of a 5-petal flower, rasterised onto a pixel grid. */
function flowerPixels(n = 30, petals = 5, stroke = 1.6): Px[] {
	const c = n / 2;
	const petalR = n * 0.2;
	const ring = n * 0.25;
	const centers = Array.from({ length: petals }, (_, i) => {
		const a = (i / petals) * Math.PI * 2 - Math.PI / 2;
		return [c + Math.cos(a) * ring, c + Math.sin(a) * ring];
	});
	const sdf = (x: number, y: number) => {
		let d = Math.hypot(x - c, y - c) - n * 0.12; // centre disc
		for (const [px, py] of centers) d = Math.min(d, Math.hypot(x - px, y - py) - petalR);
		return d;
	};
	const centreRing = (x: number, y: number) => Math.abs(Math.hypot(x - c, y - c) - n * 0.11);
	const out: Px[] = [];
	for (let y = 0; y < n; y++)
		for (let x = 0; x < n; x++) {
			const d = sdf(x + 0.5, y + 0.5);
			if ((d <= 0 && d > -stroke) || centreRing(x + 0.5, y + 0.5) < 0.75) out.push([x, y]);
		}
	return out;
}

export function PixelFlower({ className = "", size = 30 }: { className?: string; size?: number }) {
	const pixels = useMemo(() => flowerPixels(size), [size]);
	return <PixelSvg pixels={pixels} size={size} className={`text-leaf ${className}`} />;
}

function fromArt(art: string[]): { pixels: Px[]; size: number } {
	const pixels: Px[] = [];
	art.forEach((row, y) => row.split("").forEach((ch, x) => ch !== "." && pixels.push([x, y])));
	return { pixels, size: Math.max(art.length, ...art.map((r) => r.length)) };
}

const ART = {
	cloud: [
		"................",
		"......####......",
		"....########....",
		"...##########...",
		"..############..",
		".##############.",
		"################",
		"################",
		".##############.",
		"................",
	],
	heart: [
		"..............",
		"..###....###..",
		".#...#..#...#.",
		"#.....##.....#",
		"#............#",
		"#............#",
		".#..........#.",
		"..#........#..",
		"...#......#...",
		"....#....#....",
		".....#..#.....",
		"......##......",
	],
	eye: [
		"................",
		".....######.....",
		"...##......##...",
		"..#...####...#..",
		".#...######...#.",
		"#....######....#",
		".#...######...#.",
		"..#...####...#..",
		"...##......##...",
		".....######.....",
	],
	code: [
		"................",
		"....#......#....",
		"...#...#....#...",
		"..#....#.....#..",
		".#....#.......#.",
		"#.....#........#",
		".#...#........#.",
		"..#..#.......#..",
		"...##.......#...",
		"....#......#....",
	],
	note: [
		"..........",
		"....######",
		"....#....#",
		"....######",
		"....#....#",
		"....#....#",
		"....#....#",
		".####..###",
		"#####.####",
		".###...##.",
	],
	spark: [
		"......#......",
		"......#......",
		".....###.....",
		"....#####....",
		"#############",
		"....#####....",
		".....###.....",
		"......#......",
		"......#......",
	],
};

export type PixelIconName = keyof typeof ART;

export function PixelIcon({ name, className = "" }: { name: PixelIconName; className?: string }) {
	const { pixels, size } = useMemo(() => fromArt(ART[name]), [name]);
	return <PixelSvg pixels={pixels} size={size} className={className} />;
}

export function PixelCloud({ className = "" }: { className?: string }) {
	return <PixelIcon name="cloud" className={`text-white drop-shadow-[0_2px_0_rgba(0,0,0,0.04)] ${className}`} />;
}

/** Jagged stepped edge, used on top/bottom of pink bands. */
export function PixelEdge({ flip = false, className = "", seed = 7 }: { flip?: boolean; className?: string; seed?: number }) {
	const cols = 120;
	const rows = 10;
	const path = useMemo(() => {
		let s = seed;
		const rand = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
		let h = 4;
		let d = `M0 ${rows}`;
		for (let x = 0; x < cols; x++) {
			h = Math.max(1, Math.min(rows - 1, h + Math.round((rand() - 0.5) * 3)));
			d += ` L${x} ${h} L${x + 1} ${h}`;
		}
		return `${d} L${cols} ${rows} Z`;
	}, [seed]);
	return (
		<svg
			viewBox={`0 0 ${cols} ${rows}`}
			preserveAspectRatio="none"
			shapeRendering="crispEdges"
			className={`block w-full h-10 md:h-16 text-pink ${flip ? "rotate-180" : ""} ${className}`}
			aria-hidden="true"
		>
			<path d={path} fill="currentColor" />
		</svg>
	);
}
