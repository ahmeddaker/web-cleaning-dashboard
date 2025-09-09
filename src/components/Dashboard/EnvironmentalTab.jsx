import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function EnvironmentalTab({ farm }) {
	const data = farm.performanceData;
	return (
		<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
			<div className="h-60">
				<div className="text-sm font-medium mb-1">Temperature Trends</div>
				<ResponsiveContainer width="100%" height="100%">
					<AreaChart data={data}>
						<CartesianGrid strokeDasharray="3 3" />
						<XAxis dataKey="date" hide />
						<YAxis />
						<Tooltip />
						<Area type="monotone" dataKey="ambientTemp" stroke="#ef4444" fill="#fecaca" />
					</AreaChart>
				</ResponsiveContainer>
			</div>
			<div className="h-60">
				<div className="text-sm font-medium mb-1">Humidity Patterns</div>
				<ResponsiveContainer width="100%" height="100%">
					<AreaChart data={data}>
						<CartesianGrid strokeDasharray="3 3" />
						<XAxis dataKey="date" hide />
						<YAxis />
						<Tooltip />
						<Area type="monotone" dataKey="humidity" stroke="#06b6d4" fill="#cffafe" />
					</AreaChart>
				</ResponsiveContainer>
			</div>
			<div className="h-60">
				<div className="text-sm font-medium mb-1">Wind Speed Distribution</div>
				<ResponsiveContainer width="100%" height="100%">
					<AreaChart data={data}>
						<CartesianGrid strokeDasharray="3 3" />
						<XAxis dataKey="date" hide />
						<YAxis />
						<Tooltip />
						<Area type="monotone" dataKey="windSpeed" stroke="#22c55e" fill="#bbf7d0" />
					</AreaChart>
				</ResponsiveContainer>
			</div>
			<div className="h-60">
				<div className="text-sm font-medium mb-1">Dust Accumulation Rate</div>
				<ResponsiveContainer width="100%" height="100%">
					<AreaChart data={data}>
						<CartesianGrid strokeDasharray="3 3" />
						<XAxis dataKey="date" hide />
						<YAxis />
						<Tooltip />
						<Area type="monotone" dataKey="dustIndex" stroke="#f59e0b" fill="#fde68a" />
					</AreaChart>
				</ResponsiveContainer>
			</div>
		</div>
	);
}

