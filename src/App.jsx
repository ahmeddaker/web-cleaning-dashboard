import { useEffect, useMemo, useCallback, useState } from 'react';
import Sidebar from './components/Layout/Sidebar.jsx';
import MainContent from './components/Layout/MainContent.jsx';
import farmsDataSource from './data/farmsData.js';
import { startRealtime, stopRealtime, subscribeRealtime } from './services/realtimeData.js';

function App() {
  const [selectedFarm, setSelectedFarm] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedCountries, setExpandedCountries] = useState({});
  const [selectedTab, setSelectedTab] = useState('performance');
  const [timeRange, setTimeRange] = useState('30d');

  const [satelliteData, setSatelliteData] = useState(null);
  const [mlPredictions, setMLPredictions] = useState(null);
  const [selected3DPanel, setSelected3DPanel] = useState(null);
  const [viewMode, setViewMode] = useState('2D');
  const [realTimeEnabled, setRealTimeEnabled] = useState(true);

  const farms = useMemo(() => farmsDataSource, []);

  useEffect(() => {
    if (realTimeEnabled) {
      startRealtime(farms);
      const unsub = subscribeRealtime((evt) => {
        // For demo: when selected farm updates, gently adjust KPIs
        if (selectedFarm && evt.farmId === selectedFarm.id && evt.dataType === 'efficiency') {
          setSelectedFarm(prev => prev ? { ...prev, kpis: { ...prev.kpis, currentEfficiency: Math.max(80, Math.min(102, prev.kpis.currentEfficiency + evt.payload.delta/10)) } } : prev);
        }
      });
      return () => { unsub(); stopRealtime(); };
    }
  }, [realTimeEnabled, farms, selectedFarm]);

  const filteredFarms = useMemo(() => {
    if (!searchTerm) return farms;
    const term = searchTerm.toLowerCase();
    return farms.filter(f => f.name.toLowerCase().includes(term));
  }, [farms, searchTerm]);

  const handleFarmSelect = useCallback((farm) => {
    setSelectedFarm(farm);
    setIsModalOpen(true);
  }, []);

  const handleModalClose = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const toggleCountryExpand = useCallback((country) => {
    setExpandedCountries(prev => ({ ...prev, [country]: !prev[country] }));
  }, []);

  return (
    <div className="h-full w-full flex">
      <aside className="hidden md:block w-[300px] shrink-0 border-r border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
        <Sidebar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          farms={filteredFarms}
          expandedCountries={expandedCountries}
          toggleCountryExpand={toggleCountryExpand}
          selectedFarm={selectedFarm}
          onSelectFarm={handleFarmSelect}
        />
      </aside>
      <main className="flex-1">
        <MainContent
          farms={filteredFarms}
          selectedFarm={selectedFarm}
          onSelectFarm={handleFarmSelect}
          isModalOpen={isModalOpen}
          onCloseModal={handleModalClose}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          timeRange={timeRange}
          setTimeRange={setTimeRange}
        />
      </main>
    </div>
  );
}

export default App;
