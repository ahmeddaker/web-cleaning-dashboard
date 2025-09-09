import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { FaSolarPanel } from 'react-icons/fa';

// Simple divIcon for a solar panel marker; can replace with custom SVG later
const iconHtml = `<div style="display:flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:6px;background:#FFA500;color:white;box-shadow:0 1px 4px rgba(0,0,0,.3)">⚡</div>`;
const solarIcon = L.divIcon({ html: iconHtml, className: '' });

export default function FarmMarker({ farm, onSelect }) {
	return (
		<Marker position={farm.position} icon={solarIcon} eventHandlers={{ click: () => onSelect(farm) }}>
			<Popup>
				<div className="text-sm">
					<div className="font-semibold">{farm.name}</div>
					<div>Eff: {farm.kpis?.currentEfficiency ?? '--'}%</div>
				</div>
			</Popup>
		</Marker>
	);
}

