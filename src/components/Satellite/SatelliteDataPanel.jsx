import { useEffect, useMemo, useState } from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { generateSatelliteMetrics } from '../../utils/mockDataGenerator.js';

export default function SatelliteDataPanel({ bbox, seed = 1 }) {
	const [metrics, setMetrics] = useState(() => generateSatelliteMetrics(seed));
	useEffect(() => {
		setMetrics(generateSatelliteMetrics(seed + Math.floor(Math.random()*100)));
	}, [bbox, seed]);

	return (
		<div className="rounded-lg border border-slate-200 dark:border-slate-700 p-3 bg-white dark:bg-slate-900 space-y-3">
			<div className="font-semibold text-sm">Satellite Metrics</div>
			<div className="grid grid-cols-2 gap-3 text-xs">
				<Metric title="AOD" value={metrics.currentAOD.toFixed(2)} series={metrics.trend.map((d,i)=>({x:i,y:d.aod}))} color="#ef4444" />
				<Metric title="NDVI" value={metrics.ndvi.toFixed(2)} series={metrics.trend.map((d,i)=>({x:i,y:Math.max(0,1-d.aod)}))} color="#22c55e" />
				<Metric title="Cloud" value={(metrics.cloud*100).toFixed(0)+'%'} series={metrics.trend.map((d,i)=>({x:i,y:Math.random()}))} color="#3b82f6" />
				<Metric title="Temp Δ" value={`${metrics.tempAnomaly.toFixed(1)}°C`} series={metrics.trend.map((d,i)=>({x:i,y:(d.aod-0.5)}))} color="#f59e0b" />
			</div>
		</div>
	);
}

function Metric({ title, value, series, color }) {
	return (
		<div className="p-2 rounded border border-slate-200 dark:border-slate-700">
			<div className="flex items-center justify-between">
				<div className="text-slate-500">{title}</div>
				<div className="font-semibold">{value}</div>
			</div>
			<div className="h-12">
				<ResponsiveContainer width="100%" height="100%">
					<LineChart data={series}>
						<Line type="monotone" dataKey="y" stroke={color} dot={false} strokeWidth={2} />
					</LineChart>
				</ResponsiveContainer>
			</div>
		</div>
	);
}

