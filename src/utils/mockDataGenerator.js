// Simple seeded RNG for reproducibility per farm/scene
export function createRng(seed = 1) {
	let s = seed >>> 0;
	return function rng() {
		// xorshift32
		s ^= s << 13; s ^= s >>> 17; s ^= s << 5;
		return ((s >>> 0) / 4294967295);
	};
}

export function generateAODGrid(bounds, cols = 20, rows = 20, seed = 1) {
	const rng = createRng(seed);
	const grid = [];
	for (let r = 0; r < rows; r++) {
		const row = [];
		for (let c = 0; c < cols; c++) {
			// spatial correlation via neighbor averaging
			const base = 0.2 + 0.6 * rng();
			const neighbor = (r>0 && c>0) ? (grid[r-1][c] + row[c-1]) / 2 : base;
			row.push(Math.min(1, Math.max(0, (base*0.6 + neighbor*0.4))));
		}
		grid.push(row);
	}
	return { cols, rows, values: grid };
}

export function generateDustForecast(days = 7, hourly = true, seed = 1) {
	const rng = createRng(seed);
	const points = [];
	const total = hourly ? days * 24 : days;
	for (let i = 0; i < total; i++) {
		const t = i / (hourly ? 24 : 1);
		const seasonal = 0.5 + 0.3 * Math.sin((t / 30) * Math.PI * 2);
		const noise = (rng() - 0.5) * 0.2;
		let value = Math.max(0, Math.min(1, seasonal + noise));
		// occasional dust storm spike
		if (rng() > 0.985) value = Math.min(1, value + 0.6);
		points.push({
			index: i,
			value,
			timestamp: new Date(Date.now() + i * (hourly ? 3600e3 : 86400e3)).toISOString(),
		});
	}
	return points;
}

export function generateNDVIHistory(days = 30, seed = 2) {
	const rng = createRng(seed);
	const arr = [];
	for (let i = 0; i < days; i++) {
		const base = 0.4 + 0.2 * Math.sin(i/12);
		arr.push({ date: new Date(Date.now() - (days-i)*86400e3).toISOString().slice(0,10), ndvi: Math.max(0, Math.min(1, base + (rng()-0.5)*0.1)) });
	}
	return arr;
}

export function generateEfficiencySeries(days = 60, seed = 3, baseEff = 95) {
	const rng = createRng(seed);
	const arr = [];
	for (let i = 0; i < days; i++) {
		let eff = baseEff - (i % 15) * (0.25 + rng()*0.15);
		if (rng() > 0.98) eff -= 2.0; // dust event dip
		arr.push({
			date: new Date(Date.now() - (days-i)*86400e3).toISOString().slice(0,10),
			efficiency: Math.max(80, Math.min(102, eff)),
		});
	}
	return arr;
}

export function generate3DScene(seed = 5, columns = 40, rows = 20) {
	const rng = createRng(seed);
	const panels = [];
	for (let r = 0; r < rows; r++) {
		for (let c = 0; c < columns; c++) {
			panels.push({
				id: r*columns + c,
				x: c * 1.2 + (rng()-0.5)*0.05,
				y: r * 1.5 + (rng()-0.5)*0.05,
				z: 0,
				efficiency: 85 + rng()*15,
				temperature: 35 + rng()*10,
				soiling: rng(),
			});
		}
	}
	const robotPaths = [
		{ id: 1, points: Array.from({length: columns}, (_, i) => ({ x: i*1.2, y: 0, z: 0 })) },
		{ id: 2, points: Array.from({length: columns}, (_, i) => ({ x: i*1.2, y: rows*1.5, z: 0 })) },
	];
	return { panels, robotPaths };
}

export function generateSatelliteMetrics(seed = 7) {
	const rng = createRng(seed);
	const currentAOD = 0.2 + rng()*0.6;
	const cloud = rng()*0.6;
	const ndvi = 0.3 + rng()*0.5;
	const tempAnomaly = -2 + rng()*6; // -2..+4 C
	return {
		currentAOD,
		cloud,
		ndvi,
		tempAnomaly,
		trend: Array.from({length: 20}, (_, i) => ({ x: i, aod: Math.max(0, Math.min(1, currentAOD + (rng()-0.5)*0.1)) }))
	};
}

