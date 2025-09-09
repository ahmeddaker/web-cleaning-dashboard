import FarmMap from '../Map/FarmMap.jsx';
import DashboardModal from '../Dashboard/DashboardModal.jsx';

export default function MainContent({ farms, selectedFarm, onSelectFarm, isModalOpen, onCloseModal, selectedTab, setSelectedTab, timeRange, setTimeRange }) {
	return (
		<div className="relative h-full w-full">
			<FarmMap farms={farms} selectedFarm={selectedFarm} onSelectFarm={onSelectFarm} />
			{isModalOpen && (
				<DashboardModal
					farm={selectedFarm}
					onClose={onCloseModal}
					selectedTab={selectedTab}
					setSelectedTab={setSelectedTab}
					timeRange={timeRange}
					setTimeRange={setTimeRange}
				/>
			)}
		</div>
	);
}

