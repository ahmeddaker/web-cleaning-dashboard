import SearchBar from '../UI/SearchBar.jsx';
import TreeView from '../UI/TreeView.jsx';

export default function Sidebar({ searchTerm, setSearchTerm, farms, expandedCountries, toggleCountryExpand, selectedFarm, onSelectFarm }) {
	return (
		<div className="h-full flex flex-col">
			<div className="p-3 border-b border-slate-200 dark:border-slate-800">
				<SearchBar value={searchTerm} onChange={setSearchTerm} />
			</div>
			<div className="flex-1 overflow-auto p-2">
				<TreeView
					farms={farms}
					expandedCountries={expandedCountries}
					toggleCountryExpand={toggleCountryExpand}
					selectedFarm={selectedFarm}
					onSelectFarm={onSelectFarm}
				/>
			</div>
		</div>
	);
}

