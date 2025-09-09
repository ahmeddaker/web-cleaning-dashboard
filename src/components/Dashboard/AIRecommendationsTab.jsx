import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';

export default function AIRecommendationsTab({ farm }) {
	const alerts = [...farm.alerts].sort((a,b) => (
		(a.priority==='high'?0:a.priority==='medium'?1:2) - (b.priority==='high'?0:b.priority==='medium'?1:2)
	));
	const roiData = [
		{ type: 'AI Supported', value: farm.kpis.roiComparison.aiSupported },
		{ type: 'Manual', value: farm.kpis.roiComparison.manual },
	];
	return (
		<div className="space-y-4">
			<div className="space-y-2">
				{alerts.map(a => (
					<div key={a.id} className={`p-3 rounded border ${a.priority==='high'?'border-red-400 bg-red-50 dark:bg-red-900/30':a.priority==='medium'?'border-amber-400 bg-amber-50 dark:bg-amber-900/30':'border-sky-400 bg-sky-50 dark:bg-sky-900/30'}`}>
						<div className="font-semibold text-sm">{a.message}</div>
						<div className="text-xs text-slate-500">Predicted drop date: {a.predictedDropDate}</div>
						<div className="text-xs">Recommendation: {a.recommendation}</div>
						<div className="mt-2 flex gap-2">
							<button className="px-2 py-1 rounded bg-solar-primary text-white">Schedule Cleaning</button>
							<button className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800">Adjust Parameters</button>
						</div>
					</div>
				))}
			</div>
			<div className="h-72">
				<ResponsiveContainer width="100%" height="100%">
					<BarChart data={roiData} margin={{ top: 10, right: 20, left: 10, bottom: 10 }}>
						<CartesianGrid strokeDasharray="3 3" />
						<XAxis dataKey="type" />
						<YAxis />
						<Tooltip />
						<Legend />
						<Bar dataKey="value" fill="#4A90E2" name="ROI (USD)" />
					</BarChart>
				</ResponsiveContainer>
			</div>
		</div>
	);
}

