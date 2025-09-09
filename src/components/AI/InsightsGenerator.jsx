import { FaExclamationTriangle } from 'react-icons/fa';

export default function InsightsGenerator({ farm }) {
	const insights = buildInsights(farm);
	return (
		<div className="space-y-2">
			{insights.map((ins, i) => (
				<div key={i} className={`p-3 rounded border ${ins.severity==='high'?'border-red-400 bg-red-50 dark:bg-red-900/30':ins.severity==='medium'?'border-amber-400 bg-amber-50 dark:bg-amber-900/30':'border-sky-400 bg-sky-50 dark:bg-sky-900/30'}`}>
					<div className="flex items-center gap-2 text-sm font-semibold"><FaExclamationTriangle /> {ins.title}</div>
					<div className="text-xs mt-1">{ins.text}</div>
					<div className="mt-2 flex gap-2">
						<button className="px-2 py-1 rounded bg-solar-primary text-white">Schedule Cleaning</button>
						<button className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800">Share</button>
					</div>
				</div>
			))}
		</div>
	);
}

function buildInsights(farm) {
	const drop = Math.max(0, 100 - farm.kpis.currentEfficiency).toFixed(1);
	return [
		{ title: 'Efficiency Decline', severity: drop>8?'high':drop>4?'medium':'low', text: `Efficiency has dropped ${drop}% over the past period, primarily due to increased dust accumulation.` },
		{ title: 'Optimal Cleaning', severity: 'medium', text: `Scheduling cleaning for ${farm.kpis.predictedOptimalCleaning} may recover up to $${farm.kpis.roiComparison.aiSupported - farm.kpis.roiComparison.manual}.` },
		{ title: 'Degradation Watch', severity: 'low', text: 'Panel degradation rate appears slightly above normal. Consider inspection of sections A3-A7.' },
	];
}

