import { useMemo } from 'react';
import AlertBadge from './AlertBadge.jsx';

function groupFarms(farms) {
	const map = new Map();
	for (const f of farms) {
		const key = `${f.country}||${f.province}`;
		if (!map.has(key)) map.set(key, { country: f.country, province: f.province, farms: [] });
		map.get(key).farms.push(f);
	}
	return Array.from(map.values()).reduce((acc, v) => {
		if (!acc[v.country]) acc[v.country] = {};
		acc[v.country][v.province] = v.farms;
		return acc;
	}, {});
}

export default function TreeView({ farms, expandedCountries, toggleCountryExpand, selectedFarm, onSelectFarm }) {
	const grouped = useMemo(() => groupFarms(farms), [farms]);
	return (
		<div className="space-y-2">
			{Object.entries(grouped).map(([country, provinces]) => {
				const expanded = !!expandedCountries[country];
				return (
					<div key={country}>
						<button className="w-full text-left font-semibold px-2 py-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded" onClick={() => toggleCountryExpand(country)}>
							{expanded ? '▾' : '▸'} {country}
						</button>
						{expanded && (
							<div className="pl-4 space-y-1">
								{Object.entries(provinces).map(([province, pf]) => (
									<div key={province}>
										<div className="text-sm text-slate-600 dark:text-slate-300 px-2 py-1">{province}</div>
										<div className="pl-2 space-y-1">
											{pf.map(f => (
												<button key={f.id} onClick={() => onSelectFarm(f)} className={`w-full text-left px-2 py-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between ${selectedFarm?.id===f.id ? 'bg-slate-100 dark:bg-slate-800' : ''}`}>
													<span>{f.name}</span>
													{f.hasAlert && <AlertBadge priority="high" />}
												</button>
											))}
										</div>
									</div>
								))}
							</div>
						)}
					</div>
				);
			})}
		</div>
	);
}

