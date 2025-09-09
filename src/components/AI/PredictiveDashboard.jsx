import { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import SoilingPredictor from '../../services/ai/SoilingPredictor.js';

export default function PredictiveDashboard({ farm }) {
	const predictor = useMemo(()=> new SoilingPredictor(farm.id), [farm.id]);
	const inputs = useMemo(()=> ({
		history: farm.performanceData.slice(-30).map(d=>({ efficiency: d.efficiency })),
		weather: farm.performanceData.slice(-30).map(d=>({ temp: d.ambientTemp, humidity: d.humidity, wind: d.windSpeed })),
		dust: farm.performanceData.slice(-30).map(d=> d.dustIndex / 300),
		daysSinceClean: farm.kpis.daysSinceLastCleaning,
	}), [farm]);
	const result = useMemo(()=> predictor.predict(inputs), [predictor, inputs]);
	const chartData = useMemo(()=> result.prediction.map(p=>({ day: 'D+'+p.day, eff: p.eff })), [result]);

	const cleaningCost = 500; // mock
	const energyLoss = Math.round(result.estimatedEnergyLoss);
	const breakEven = energyLoss > cleaningCost ? 'Clean now' : 'Defer';

	return (
		<div className="space-y-4">
			<div className="grid grid-cols-1 md:grid-cols-3 gap-3">
				<div className="rounded border border-slate-200 dark:border-slate-700 p-3">
					<div className="text-sm font-semibold mb-2">Efficiency Prediction (7d)</div>
					<div className="h-48">
						<ResponsiveContainer width="100%" height="100%">
							<AreaChart data={chartData}>
								<CartesianGrid strokeDasharray="3 3" />
								<XAxis dataKey="day" />
								<YAxis domain={[80,100]} />
								<Tooltip />
								<Area type="monotone" dataKey="eff" stroke="#22c55e" fill="#bbf7d0" />
							</AreaChart>
						</ResponsiveContainer>
					</div>
					<div className="text-xs mt-1">Confidence: {(result.confidence*100).toFixed(0)}% • Optimal cleaning in D+{result.optimalCleaningDay}</div>
				</div>
				<div className="rounded border border-slate-200 dark:border-slate-700 p-3">
					<div className="text-sm font-semibold mb-2">Cleaning ROI</div>
					<div className="text-xs">Estimated Energy Loss: ${energyLoss}</div>
					<div className="text-xs">Cleaning Cost: ${cleaningCost}</div>
					<div className="mt-2 font-semibold">Recommendation: {breakEven}</div>
				</div>
				<div className="rounded border border-slate-200 dark:border-slate-700 p-3">
					<div className="text-sm font-semibold mb-2">Failure Risk</div>
					<div className="text-xs">Degradation risk: {Math.round((1 - result.confidence)*100)}%</div>
					<div className="text-xs">Preventive maintenance: Inspect in 14 days</div>
				</div>
			</div>
		</div>
	);
}

