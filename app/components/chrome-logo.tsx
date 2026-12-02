"use client";

/**
 * Rotating chrome logo for the hero — a different one every day.
 *
 * - Six procedural shapes live in ./logo-shapes.ts; one is chosen per IST day.
 *   Preview any of them with ?logo=1 … ?logo=6 (or 7 for your .glb).
 * - Drop a Blender export at /public/models/logo.glb and it joins the daily
 *   rotation automatically (chrome material, auto-centred, scaled to fit).
 * - Lighting is built from local light panels (no HDR downloads), so the
 *   reflections stay crisp and the site works offline.
 */

import { Canvas, useFrame } from "@react-three/fiber";
import {
	Center,
	Environment,
	Lightformer,
	PresentationControls,
	useGLTF,
} from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { LOGO_SHAPES, pickLogoIndex } from "./logo-shapes";

export const LOGO_MODEL_URL = "/models/logo.glb";

function useChromeMaterial() {
	return useMemo(
		() =>
			new THREE.MeshPhysicalMaterial({
				color: new THREE.Color("#e9e9ec"),
				metalness: 1,
				roughness: 0.06,
				envMapIntensity: 1.6,
			}),
		[],
	);
}

function ProceduralLogo({ index, material }: { index: number; material: THREE.Material }) {
	const geometry = useMemo(() => LOGO_SHAPES[index].build(), [index]);
	useEffect(() => () => geometry.dispose(), [geometry]);
	return <mesh geometry={geometry} material={material} />;
}

/** The user's own logo, exported from Blender as .glb */
function LogoModel({ url, material }: { url: string; material: THREE.Material }) {
	const { scene } = useGLTF(url);
	const model = useMemo(() => {
		const root = scene.clone(true);
		root.traverse((o) => {
			const mesh = o as THREE.Mesh;
			if (mesh.isMesh) {
				mesh.material = material;
				mesh.castShadow = false;
			}
		});
		const box = new THREE.Box3().setFromObject(root);
		const size = box.getSize(new THREE.Vector3());
		const scale = 2.8 / Math.max(size.x, size.y, size.z || 1);
		root.scale.setScalar(scale);
		return root;
	}, [scene, material]);
	return <primitive object={model} />;
}

function Spinner({ children, active }: { children: React.ReactNode; active: boolean }) {
	const speed = useRef(0.45);
	const group = useRef<THREE.Group>(null);
	useFrame((state, delta) => {
		const g = group.current;
		if (!g) return;
		// spins faster while it's revealed
		speed.current = THREE.MathUtils.damp(speed.current, active ? 1.4 : 0.45, 4, delta);
		g.rotation.y += delta * speed.current;
		// gentle tilt towards the pointer
		const tx = state.pointer.y * 0.25 + Math.sin(state.clock.elapsedTime * 0.6) * 0.08;
		g.rotation.x = THREE.MathUtils.damp(g.rotation.x, tx, 3, delta);
		g.position.y = Math.sin(state.clock.elapsedTime * 0.9) * 0.06;
		// keep it from overflowing on narrow / portrait screens
		g.scale.setScalar(Math.min(state.viewport.width, state.viewport.height) / 3.2);
	});
	return <group ref={group}>{children}</group>;
}

function StudioLights() {
	return (
		<Environment resolution={256} frames={1}>
			<color attach="background" args={["#34343a"]} />
			{/* big soft key from the top */}
			<Lightformer intensity={4} position={[0, 5, -2]} rotation-x={Math.PI / 2} scale={[10, 4, 1]} />
			{/* long strip lights give chrome its sharp streaks */}
			<Lightformer intensity={3} position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[20, 0.6, 1]} />
			<Lightformer intensity={3} position={[5, -1, -1]} rotation-y={-Math.PI / 2} scale={[20, 0.6, 1]} />
			<Lightformer intensity={2.5} position={[0, 0, 6]} scale={[8, 1.2, 1]} />
			<Lightformer intensity={1.5} position={[-3, 2, 5]} scale={[3, 3, 1]} />
			{/* pink bounce so the chrome picks up the site's accent */}
			<Lightformer color="#ff4fa3" intensity={1.2} position={[0, -4, 2]} rotation-x={-Math.PI / 2} scale={[12, 6, 1]} />
			<Lightformer color="#ffffff" intensity={2} form="ring" position={[3, 3, 4]} scale={2} />
		</Environment>
	);
}

export type LogoInfo = { index: number; total: number; name: string };

export default function ChromeLogo({
	className,
	active = false,
	onPick,
}: {
	className?: string;
	active?: boolean;
	onPick?: (info: LogoInfo) => void;
}) {
	const [hasModel, setHasModel] = useState<boolean | null>(null);
	const [index, setIndex] = useState<number | null>(null);
	const wrap = useRef<HTMLDivElement>(null);
	const [visible, setVisible] = useState(true);
	// touch devices: a little less sharpness, a lot smoother
	const [coarse] = useState(
		() => typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches,
	);

	useEffect(() => {
		const el = wrap.current;
		if (!el) return;
		let inView = true;
		const update = () => setVisible(inView && document.visibilityState === "visible");
		const io = new IntersectionObserver(([e]) => {
			inView = e.isIntersecting;
			update();
		});
		io.observe(el);
		document.addEventListener("visibilitychange", update);
		return () => {
			io.disconnect();
			document.removeEventListener("visibilitychange", update);
		};
	}, []);

	useEffect(() => {
		if (hasModel === null) return;
		const total = LOGO_SHAPES.length + (hasModel ? 1 : 0);
		const i = pickLogoIndex(total);
		setIndex(i);
		onPick?.({ index: i, total, name: i < LOGO_SHAPES.length ? LOGO_SHAPES[i].name : "Signature" });
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [hasModel]);

	useEffect(() => {
		let alive = true;
		fetch(LOGO_MODEL_URL, { method: "HEAD" })
			.then((r) => alive && setHasModel(r.ok && !(r.headers.get("content-type") || "").includes("text/html")))
			.catch(() => alive && setHasModel(false));
		return () => {
			alive = false;
		};
	}, []);

	return (
		<div ref={wrap} className={className}>
			<Canvas
				// cap pixel density: 1.5x looks identical on chrome, ~45% less GPU work than 2x
				dpr={coarse ? [1, 1.25] : [1, 1.5]}
				// stop rendering entirely when the hero is off-screen or the tab is hidden
				frameloop={visible ? "always" : "never"}
				performance={{ min: 0.6 }}
				camera={{ position: [0, 0, 6], fov: 35 }}
				// the 3D canvas never takes the mouse: hover is handled only by the EE letters
				style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
				gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
			>
				<StudioLights />
				<PresentationControls
					global
					cursor
					snap
					speed={1.4}
					polar={[-0.4, 0.4]}
					azimuth={[-Infinity, Infinity]}
				>
					<Spinner active={active}>
						<Suspense fallback={null}>
							<Scene index={index} />
						</Suspense>
					</Spinner>
				</PresentationControls>
			</Canvas>
		</div>
	);
}

function Scene({ index }: { index: number | null }) {
	const material = useChromeMaterial();
	if (index === null) return null;
	return (
		<Center>
			{index < LOGO_SHAPES.length ? (
				<ProceduralLogo index={index} material={material} />
			) : (
				<LogoModel url={LOGO_MODEL_URL} material={material} />
			)}
		</Center>
	);
}
