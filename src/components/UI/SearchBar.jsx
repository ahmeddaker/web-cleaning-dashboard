import { useMemo } from 'react';

export default function SearchBar({ value, onChange }) {
	return (
		<div className="relative">
			<input
				type="text"
				className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-solar-secondary"
				placeholder="Search farms..."
				value={value}
				onChange={(e) => onChange(e.target.value)}
			/>
		</div>
	);
}

