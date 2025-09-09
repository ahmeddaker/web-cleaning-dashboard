import KPICard from '../UI/KPICard.jsx';
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function PerformanceTab({ farm, timeRange }) {
	const data = farm.performanceData;
	return (
		<div className="space-y-4">
			<div className="grid grid-cols-2 md:grid-cols-4 gap-3">
				<KPICard title="Current Efficiency" value={`${farm.kpis.currentEfficiency}%`} tone={farm.kpis.currentEfficiency > 92 ? 'good' : 'bad'} />
				<KPICard title="Soiling Loss" value={`${farm.kpis.soilingLoss}%`} tone={farm.kpis.soilingLoss < 8 ? 'good' : 'bad'} />
				<KPICard title="Days Since Last Cleaning" value={farm.kpis.daysSinceLastCleaning} />
				<KPICard title="Water Used YTD" value={`${farm.kpis.waterUsedYTD} L/m²`} />
			</div>
			<div className="h-80">
				<ResponsiveContainer width="100%" height="100%">
					<LineChart data={data} margin={{ top: 10, right: 20, left: 10, bottom: 10 }}>
						<CartesianGrid strokeDasharray="3 3" />
						<XAxis dataKey="date" hide={false} />
						<YAxis yAxisId="left" domain={[70, 105]} />
						<YAxis yAxisId="right" orientation="right" />
						<Tooltip />
						<Legend />
						<Line yAxisId="left" type="monotone" dataKey="efficiency" stroke="#22c55e" dot={false} name="Efficiency (%)" />
						<Line yAxisId="right" type="monotone" dataKey="dustIndex" stroke="#f59e0b" dot={false} name="Dust Index" />
						<Line yAxisId="right" type="monotone" dataKey="solarIrradiance" stroke="#3b82f6" dot={false} name="Irradiance" />
					</LineChart>
				</ResponsiveContainer>
			</div>
		</div>
	);
}

