import { useMemo } from 'react';
import SolarFarm3D from './SolarFarm3D.jsx';

export default function TwinDashboard({ seed = 1 }) {
	const sceneSeed = useMemo(()=> seed, [seed]);
	return (
		<div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
			<div className="lg:col-span-2">
				<SolarFarm3D seed={sceneSeed} />
			</div>
			<div className="space-y-3">
				<div className="rounded border border-slate-200 dark:border-slate-700 p-3">
					<div className="text-sm font-semibold mb-1">View Presets</div>
					<div className="flex flex-wrap gap-2 text-xs">
						<button className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800">Top</button>
						<button className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800">Isometric</button>
						<button className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800">Front</button>
					</div>
				</div>
				<div className="rounded border border-slate-200 dark:border-slate-700 p-3">
					<div className="text-sm font-semibold mb-1">Time Controls</div>
					<input type="range" min="0" max="24" step="1" className="w-full" />
				</div>
				<div className="rounded border border-slate-200 dark:border-slate-700 p-3">
					<div className="text-sm font-semibold mb-1">Metrics</div>
					<div className="text-xs space-y-1">
						<div>FPS: ~60</div>
						<div>Panels: 2000</div>
						<div>Robots: 2</div>
					</div>
				</div>
			</div>
		</div>
	);
}

