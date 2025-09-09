import { Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { generate3DScene } from '../../utils/mockDataGenerator.js';

export default function SolarFarm3D({ seed = 1 }) {
	const scene = useMemo(()=> generate3DScene(seed, 50, 25), [seed]);
	return (
		<div className="h-[60vh] w-full rounded border border-slate-200 dark:border-slate-700">
			<Canvas camera={{ position: [30, 30, 30], fov: 50 }}>
				<ambientLight intensity={0.8} />
				<directionalLight position={[10,20,10]} intensity={0.8} />
				<Suspense fallback={null}>
					<Panels panels={scene.panels} />
				</Suspense>
				<OrbitControls enablePan enableRotate enableZoom minDistance={10} maxDistance={120} />
			</Canvas>
		</div>
	);
}

function Panels({ panels }) {
	return (
		<group>
			{panels.slice(0, 2000).map(p => (
				<mesh key={p.id} position={[p.x, p.z, p.y]}>
					<boxGeometry args={[1.1, 0.05, 1.4]} />
					<meshStandardMaterial color={p.efficiency > 92 ? '#22c55e' : p.efficiency > 88 ? '#eab308' : '#ef4444'} />
				</mesh>
			))}
		</group>
	);
}

