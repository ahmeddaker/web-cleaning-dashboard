import { useCallback, useRef, useState } from 'react';

export default function PanelInspector() {
	const [image, setImage] = useState(null);
	const [detections, setDetections] = useState([]);
	const [processing, setProcessing] = useState(false);
	const imgRef = useRef(null);

	const onDrop = useCallback((e) => {
		e.preventDefault();
		const file = e.dataTransfer?.files?.[0];
		if (file) {
			const url = URL.createObjectURL(file);
			setImage(url);
			setProcessing(true);
			setDetections([]);
			setTimeout(() => {
				setDetections(generateDetections());
				setProcessing(false);
			}, 1800);
		}
	}, []);

	return (
		<div className="border border-dashed border-slate-300 dark:border-slate-700 rounded p-4" onDragOver={(e)=>e.preventDefault()} onDrop={onDrop}>
			<div className="text-sm mb-2 font-semibold">Panel Inspector (Drop an image here)</div>
			<div className="relative min-h-60 flex items-center justify-center bg-slate-50 dark:bg-slate-800 rounded">
				{!image && <div className="text-xs text-slate-500">Drag & drop an image</div>}
				{image && (
					<img ref={imgRef} src={image} alt="panel" className="max-h-80 object-contain rounded" />
				)}
				{processing && <div className="absolute inset-0 flex items-center justify-center"><div className="animate-pulse px-3 py-1 rounded bg-slate-900/70 text-white">Analyzing...</div></div>}
				{!processing && detections.map((d,i) => (
					<div key={i} className="absolute border-2" style={{ left: d.x+'%', top: d.y+'%', width: d.w+'%', height: d.h+'%', borderColor: d.color}} title={`${d.type} (${Math.round(d.conf*100)}%)`} />
				))}
			</div>
			{detections.length>0 && (
				<div className="mt-3 text-xs space-y-1">
					<div className="font-semibold">Assessment</div>
					{detections.map((d,i)=>(<div key={i}>- {d.type}: {Math.round(d.conf*100)}% confidence</div>))}
					<div className="mt-2">Recommendation: {getRecommendation(detections)}</div>
				</div>
			)}
		</div>
	);
}

function generateDetections() {
	const types = [
		{ type: 'Soiling Patch', color: '#f59e0b' },
		{ type: 'Crack', color: '#ef4444' },
		{ type: 'Hotspot', color: '#e11d48' },
		{ type: 'Bird Dropping', color: '#eab308' },
	];
	const count = 2 + Math.floor(Math.random()*4);
	return Array.from({length: count}, () => {
		const t = types[Math.floor(Math.random()*types.length)];
		return { type: t.type, color: t.color, conf: 0.7 + Math.random()*0.25, x: Math.random()*70, y: Math.random()*70, w: 10+Math.random()*20, h: 10+Math.random()*20 };
	});
}

function getRecommendation(dets) {
	const hasCrack = dets.some(d=>d.type==='Crack');
	const heavySoiling = dets.some(d=>d.type==='Soiling Patch' && d.w*d.h>400);
	if (hasCrack) return 'Schedule inspection and repair';
	if (heavySoiling) return 'Deploy robot cleaning (high priority)';
	return 'Monitor and schedule routine cleaning';
}

