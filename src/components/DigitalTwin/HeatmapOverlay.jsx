import { useMemo } from 'react';

export default function HeatmapOverlay({ panels, mode = 'efficiency' }) {
	const colors = useMemo(()=> panels.map(p => pickColor(mode, p)), [panels, mode]);
	return (
		<group>
			{panels.slice(0, 1500).map((p, i) => (
				<mesh key={p.id} position={[p.x, p.z+0.06, p.y]}>
					<boxGeometry args={[1.12, 0.01, 1.42]} />
					<meshStandardMaterial color={colors[i]} transparent opacity={0.6} />
				</mesh>
			))}
		</group>
	);
}

function pickColor(mode, p) {
	if (mode==='temperature') return lerpColor('#60a5fa', '#ef4444', (p.temperature-30)/20);
	if (mode==='soiling') return lerpColor('#86efac', '#78350f', p.soiling);
	if (mode==='power') return lerpColor('#22c55e', '#ef4444', 1 - (p.efficiency-80)/20);
	return lerpColor('#22c55e', '#ef4444', 1 - (p.efficiency-80)/20);
}

function lerpColor(a, b, t) {
	const ca = hexToRgb(a), cb = hexToRgb(b); const k = Math.max(0, Math.min(1, t));
	return `rgb(${Math.round(ca.r+(cb.r-ca.r)*k)}, ${Math.round(ca.g+(cb.g-ca.g)*k)}, ${Math.round(ca.b+(cb.b-ca.b)*k)})`;
}
function hexToRgb(hex) { const s = hex.replace('#',''); return { r: parseInt(s.slice(0,2),16), g: parseInt(s.slice(2,4),16), b: parseInt(s.slice(4,6),16) }; }

