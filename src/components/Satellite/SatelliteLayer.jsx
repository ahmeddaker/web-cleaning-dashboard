import { useEffect, useMemo, useRef, useState } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import { generateAODGrid, generateDustForecast } from '../../utils/mockDataGenerator.js';

export default function SatelliteLayer({ active, bounds, seed = 1 }) {
	const map = useMap();
	const [layerState, setLayerState] = useState({ sentinel: true, aod: true, dust: false });
	const [opacity, setOpacity] = useState({ sentinel: 0.5, aod: 0.5, dust: 0.6 });
	const [timeIndex, setTimeIndex] = useState(0);
	const layerGroupRef = useRef(null);
	const sentinelRef = useRef(null);

	const aodGrid = useMemo(() => generateAODGrid(bounds, 30, 30, seed + timeIndex), [bounds, seed, timeIndex]);
	useMemo(() => generateDustForecast(7, true, seed+2), [seed]);

	useEffect(() => {
		if (!active) {
			cleanup(map, layerGroupRef, sentinelRef);
			return;
		}

		// Sentinel mock overlay
		if (layerState.sentinel && !sentinelRef.current) {
			sentinelRef.current = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', { opacity: opacity.sentinel, className: 'satellite-overlay' });
			sentinelRef.current.addTo(map);
		}
		if (!layerState.sentinel && sentinelRef.current) {
			map.removeLayer(sentinelRef.current); sentinelRef.current = null;
		}
		if (sentinelRef.current) sentinelRef.current.setOpacity(opacity.sentinel);

		// AOD grid redraw
		if (!layerGroupRef.current) {
			layerGroupRef.current = L.layerGroup().addTo(map);
		}
		redrawAOD(map, layerGroupRef.current, aodGrid, opacity.aod, layerState.aod);

		const onMove = () => redrawAOD(map, layerGroupRef.current, aodGrid, opacity.aod, layerState.aod);
		map.on('moveend zoomend', onMove);
		return () => { map.off('moveend zoomend', onMove); };
	}, [active, layerState, opacity, aodGrid, map]);

	return (
		<div className="absolute left-2 top-2 z-[1200] glass-effect rounded p-2 text-xs space-y-2">
			<div className="font-semibold">Satellite Layers</div>
			<div className="space-y-1">
				<label className="flex items-center gap-2">
					<input type="checkbox" checked={layerState.sentinel} onChange={e => setLayerState(s => ({...s, sentinel: e.target.checked}))} /> Sentinel-2
				</label>
				<input type="range" min="0" max="1" step="0.05" value={opacity.sentinel} onChange={e => setOpacity(o => ({...o, sentinel: Number(e.target.value)}))} />
				<label className="flex items-center gap-2">
					<input type="checkbox" checked={layerState.aod} onChange={e => setLayerState(s => ({...s, aod: e.target.checked}))} /> MODIS AOD
				</label>
				<input type="range" min="0" max="1" step="0.05" value={opacity.aod} onChange={e => setOpacity(o => ({...o, aod: Number(e.target.value)}))} />
				<label className="flex items-center gap-2">
					<input type="checkbox" checked={layerState.dust} onChange={e => setLayerState(s => ({...s, dust: e.target.checked}))} /> Dust Index
				</label>
				<input type="range" min="0" max="1" step="0.05" value={opacity.dust} onChange={e => setOpacity(o => ({...o, dust: Number(e.target.value)}))} />
			</div>
			<div>
				<div className="text-[10px] mb-1">Time</div>
				<input type="range" min="0" max="6" step="1" value={timeIndex} onChange={e => setTimeIndex(Number(e.target.value))} />
			</div>
			<div className="heatmap-gradient h-2 rounded" />
		</div>
	);
}

function cleanup(map, layerGroupRef, sentinelRef) {
	if (layerGroupRef.current) { layerGroupRef.current.clearLayers(); map.removeLayer(layerGroupRef.current); layerGroupRef.current = null; }
	if (sentinelRef.current) { map.removeLayer(sentinelRef.current); sentinelRef.current = null; }
}

function redrawAOD(map, group, grid, opacity, enabled) {
	group.clearLayers();
	if (!enabled) return;
	const b = map.getBounds();
	const lat0 = b.getSouth();
	const lat1 = b.getNorth();
	const lng0 = b.getWest();
	const lng1 = b.getEast();
	const { rows, cols, values } = grid;
	for (let r = 0; r < rows; r++) {
		for (let c = 0; c < cols; c++) {
			const v = values[r][c];
			const latA = lat0 + (lat1-lat0) * (r/rows);
			const latB = lat0 + (lat1-lat0) * ((r+1)/rows);
			const lngA = lng0 + (lng1-lng0) * (c/cols);
			const lngB = lng0 + (lng1-lng0) * ((c+1)/cols);
			const rect = L.rectangle([[latA, lngA],[latB, lngB]], { weight: 0, fillOpacity: opacity, fillColor: aodColor(v) });
			rect.addTo(group);
		}
	}
}

function aodColor(v) {
	// smooth green->yellow->red
	if (v <= 0.5) return lerpColor('#22c55e', '#eab308', v/0.5);
	return lerpColor('#eab308', '#ef4444', (v-0.5)/0.5);
}

function lerpColor(a, b, t) {
	const ca = hexToRgb(a), cb = hexToRgb(b); const k = Math.max(0, Math.min(1, t));
	return `rgb(${Math.round(ca.r+(cb.r-ca.r)*k)}, ${Math.round(ca.g+(cb.g-ca.g)*k)}, ${Math.round(ca.b+(cb.b-ca.b)*k)})`;
}
function hexToRgb(hex) { const s = hex.replace('#',''); return { r: parseInt(s.slice(0,2),16), g: parseInt(s.slice(2,4),16), b: parseInt(s.slice(4,6),16) }; }
