import PerformanceTab from './PerformanceTab.jsx';
import CleaningLogTab from './CleaningLogTab.jsx';
import AIRecommendationsTab from './AIRecommendationsTab.jsx';
import EnvironmentalTab from './EnvironmentalTab.jsx';

export default function DashboardModal({ farm, onClose, selectedTab, setSelectedTab, timeRange, setTimeRange }) {
	if (!farm) return null;
	return (
		<div className="fixed inset-0 z-[2000]">
			<div className="absolute inset-0 bg-black/50 z-0" onClick={onClose} />
			<div className="absolute z-10 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[85vh] bg-white dark:bg-slate-900 rounded-lg shadow-xl flex flex-col">
				<header className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
					<div>
						<h2 className="text-lg font-semibold">{farm.name}</h2>
						<p className="text-xs text-slate-500">{farm.country} • {farm.province}</p>
					</div>
					<button onClick={onClose} className="px-3 py-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700">✕</button>
				</header>
				<nav className="px-4 pt-3 flex gap-2 border-b border-slate-200 dark:border-slate-800">
					{['performance','cleaning','ai','environment'].map(t => (
						<button key={t} onClick={() => setSelectedTab(t)} className={`px-3 py-2 rounded-t ${selectedTab===t ? 'bg-solar-primary text-white' : 'bg-slate-100 dark:bg-slate-800'}`}>{t.toUpperCase()}</button>
					))}
					<div className="ml-auto flex items-center gap-2 text-sm">
						<span>Range:</span>
						{['7d','30d','90d','1y'].map(r => (
							<button key={r} onClick={() => setTimeRange(r)} className={`px-2 py-1 rounded ${timeRange===r ? 'bg-solar-secondary text-white' : 'bg-slate-100 dark:bg-slate-800'}`}>{r}</button>
						))}
					</div>
				</nav>
				<section className="flex-1 overflow-auto p-4">
					{selectedTab === 'performance' && <PerformanceTab farm={farm} timeRange={timeRange} />}
					{selectedTab === 'cleaning' && <CleaningLogTab farm={farm} />}
					{selectedTab === 'ai' && <AIRecommendationsTab farm={farm} />}
					{selectedTab === 'environment' && <EnvironmentalTab farm={farm} />}
				</section>
			</div>
		</div>
	);
}
