import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';

export default function CleaningRobots({ paths = [] }) {
	return (
		<group>
			{paths.map((p) => (
				<Robot key={p.id} path={p.points} />
			))}
		</group>
	);
}

function Robot({ path }) {
	const ref = useRef();
	useFrame(({ clock }) => {
		const t = (clock.elapsedTime * 0.2) % path.length; const i = Math.floor(t);
		const a = path[i]; const b = path[(i+1)%path.length]; const k = t - i;
		if (ref.current && a && b) {
			ref.current.position.set(a.x + (b.x-a.x)*k, 0.2, a.y + (b.y-a.y)*k);
		}
	});
	return (
		<mesh ref={ref}>
			<boxGeometry args={[0.5, 0.2, 0.3]} />
			<meshStandardMaterial color="#4B5563" />
		</mesh>
	);
}

