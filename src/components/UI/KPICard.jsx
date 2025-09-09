export default function KPICard({ title, value, subtitle, tone = 'neutral' }) {
	const toneClass = tone === 'good' ? 'border-green-400' : tone === 'bad' ? 'border-red-400' : 'border-slate-200 dark:border-slate-700';
	return (
		<div className={`rounded-lg border ${toneClass} p-3 bg-white dark:bg-slate-900`}> 
			<div className="text-xs text-slate-500">{title}</div>
			<div className="text-xl font-semibold">{value}</div>
			{subtitle && <div className="text-xs text-slate-400 mt-1">{subtitle}</div>}
		</div>
	);
}

