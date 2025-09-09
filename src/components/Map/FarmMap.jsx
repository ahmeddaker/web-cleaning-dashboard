import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import FarmMarker from './FarmMarker.jsx';
import MarkerClusterGroup from 'react-leaflet-cluster';
import SatelliteLayer from '../Satellite/SatelliteLayer.jsx';
import DustForecastWidget from '../Weather/DustForecastWidget.jsx';

const defaultCenter = [24.7136, 46.6753]; // Riyadh as a central point

function MapFlyTo({ position }) {
	const map = useMap();
	if (position) {
		map.flyTo(position, Math.max(map.getZoom(), 8), { duration: 0.8 });
	}
	return null;
}

export default function FarmMap({ farms, selectedFarm, onSelectFarm }) {
	const center = selectedFarm?.position ?? defaultCenter;
	return (
		<div className="relative h-full w-full">
			<MapContainer center={center} zoom={5} className="h-full w-full" scrollWheelZoom>
				<TileLayer
					attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
					url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
				/>
				{selectedFarm && <MapFlyTo position={selectedFarm.position} />}
				<MarkerClusterGroup chunkedLoading>
					{farms.map((f) => (
						<FarmMarker key={f.id} farm={f} onSelect={onSelectFarm} />
					))}
				</MarkerClusterGroup>
				{/* Satellite layer must be inside MapContainer to use useMap() */}
				<SatelliteLayer active={true} bounds={null} seed={selectedFarm?.id || 1} />
			</MapContainer>
			<div className="absolute right-2 bottom-2 z-[1100] max-w-xs">
				<DustForecastWidget seed={selectedFarm?.id || 1} />
			</div>
		</div>
	);
}
