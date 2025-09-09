import { useMemo, useState } from 'react';

export default function CleaningLogTab({ farm }) {
	const [sortKey, setSortKey] = useState('date');
	const [sortDir, setSortDir] = useState('desc');
	const rows = useMemo(() => {
		const arr = [...farm.cleaningLog];
		arr.sort((a,b) => {
			const dir = sortDir === 'asc' ? 1 : -1;
			if (a[sortKey] < b[sortKey]) return -1*dir;
			if (a[sortKey] > b[sortKey]) return 1*dir;
			return 0;
		});
		return arr;
	}, [farm.cleaningLog, sortKey, sortDir]);

	function toggleSort(key) {
		if (key === sortKey) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
		else { setSortKey(key); setSortDir('asc'); }
	}

	function exportCSV() {
		const header = ['Date','Method','Water Used','Duration','Eff Before','Eff After','Improvement'];
		const lines = rows.map(r => [r.date, r.method, r.waterUsed, r.duration, r.efficiencyBefore, r.efficiencyAfter, (r.efficiencyAfter - r.efficiencyBefore).toFixed(1)].join(','));
		const csv = [header.join(','), ...lines].join('\n');
		const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = `${farm.name.replace(/\s+/g,'_')}_cleaning_log.csv`;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
	}

	return (
		<div className="space-y-3">
			<div className="flex items-center gap-2">
				<button onClick={exportCSV} className="px-3 py-1 rounded bg-solar-secondary text-white">Export Log</button>
				<button className="px-3 py-1 rounded bg-solar-primary text-white">Simulate New Cleaning</button>
			</div>
			<div className="overflow-auto border border-slate-200 dark:border-slate-700 rounded">
				<table className="min-w-full text-sm">
					<thead className="bg-slate-50 dark:bg-slate-800">
						<tr>
							{[
								{ key: 'date', label: 'Date' },
								{ key: 'method', label: 'Method' },
								{ key: 'waterUsed', label: 'Water Used (L/m²)' },
								{ key: 'duration', label: 'Duration (min)' },
								{ key: 'efficiencyBefore', label: 'Eff Before (%)' },
								{ key: 'efficiencyAfter', label: 'Eff After (%)' },
								{ key: 'improvement', label: 'Improvement (%)' },
							].map(col => (
								<th key={col.key} className="text-left px-3 py-2 cursor-pointer" onClick={() => toggleSort(col.key)}>{col.label}</th>
							))}
						</tr>
					</thead>
					<tbody>
						{rows.map((r, idx) => (
							<tr key={idx} className="border-t border-slate-100 dark:border-slate-800">
								<td className="px-3 py-2">{r.date}</td>
								<td className={`px-3 py-2 ${r.method === 'Robot' ? 'text-green-600' : 'text-blue-600'}`}>{r.method}</td>
								<td className="px-3 py-2">{r.waterUsed}</td>
								<td className="px-3 py-2">{r.duration}</td>
								<td className="px-3 py-2">{r.efficiencyBefore}</td>
								<td className="px-3 py-2">{r.efficiencyAfter}</td>
								<td className="px-3 py-2">{(r.efficiencyAfter - r.efficiencyBefore).toFixed(1)}</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}

