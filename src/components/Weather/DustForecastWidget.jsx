import { useMemo } from 'react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { generateDustForecast } from '../../utils/mockDataGenerator.js';

export default function DustForecastWidget({ seed = 1 }) {
	const data = useMemo(() => generateDustForecast(7, true, seed).map(p => ({ x: p.timestamp, y: Math.max(0, Math.min(1, p.value)) })), [seed]);
	return (
		<div className="rounded-lg border border-slate-200 dark:border-slate-700 p-3 bg-white/90 dark:bg-slate-900/90 glass-effect">
			<div className="text-sm font-semibold mb-2">7-Day Dust Forecast</div>
			<div className="h-28">
				<ResponsiveContainer width="100%" height="100%">
					<AreaChart data={data} margin={{ top: 4, right: 4, left: 4, bottom: 0 }}>
						<Area type="monotone" dataKey="y" stroke="#f59e0b" fill="#fde68a" isAnimationActive={false} />
					</AreaChart>
				</ResponsiveContainer>
			</div>
			<div className="mt-2 text-xs flex items-center gap-2">
				<span>Severity:</span>
				<div className="w-20 h-2 heatmap-gradient rounded" />
			</div>
		</div>
	);
}
