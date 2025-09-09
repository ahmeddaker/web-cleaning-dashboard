import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';

export default function EnvironmentEffects() {
	const sun = useRef();
	useFrame(({ clock }) => {
		const t = clock.elapsedTime * 0.1; // slow day cycle
		if (sun.current) {
			sun.current.position.set(Math.cos(t)*20, 15 + Math.sin(t)*10, Math.sin(t)*20);
		}
	});
	return (
		<directionalLight ref={sun} intensity={0.6} />
	);
}

