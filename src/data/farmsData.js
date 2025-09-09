import { createRng } from '../utils/mockDataGenerator.js';

function generatePerformance(days = 90, startDate = new Date('2024-01-01'), seed = 1) {
	const rng = createRng(seed);
	const arr = [];
	let baseEff = 90 + rng()*10;
	for (let i = 0; i < days; i++) {
		const d = new Date(startDate);
		d.setDate(d.getDate() + i);
		const dustIndex = Math.max(50, Math.min(280, 60 + (i % 30) * (2 + rng()*2) + rng()*20));
		const efficiency = Math.max(82, Math.min(103, baseEff - (i % 20) * (0.5 + rng()*0.2) + (rng()-0.5)*0.6));
		arr.push({
			date: d.toISOString().slice(0,10),
			ambientTemp: 20 + Math.sin(i/15) * 10 + (rng()-0.5)*2,
			humidity: 25 + (i % 10) * 3 + (rng()-0.5)*5,
			windSpeed: 1 + (i % 5) * 0.6 + (rng()-0.5)*0.5,
			dustIndex,
			solarIrradiance: 4 + Math.sin(i/7) * 2 + (rng()-0.5)*0.5,
			dailyEnergyOutput: 42000 + Math.floor(Math.sin(i/10)*2000 + (rng()-0.5)*1500),
			efficiency,
			soilingLoss: Math.max(0, 100 - efficiency),
			cleaningEvent: 'No'
		});
	}
	return arr;
}

function createFarm(id, name, position, country, province) {
	const rng = createRng(id * 1337);
	const perf = generatePerformance(120, new Date('2024-01-01'), id * 101);
	const effNow = perf[perf.length-1].efficiency;
	return {
		id,
		name,
		position,
		country,
		province,
		capacity: `${40 + Math.floor(rng()*20)} MW`,
		panelCount: 100000 + Math.floor(rng()*60000),
		hasAlert: rng() > 0.7,
		performanceData: perf,
		cleaningLog: [
			{ date: '2024-03-29', method: rng()>0.5?'Manual':'Robot', waterUsed: +(rng()*0.2).toFixed(2), duration: 40 + Math.floor(rng()*40), efficiencyBefore: +(effNow - (rng()*8+4)).toFixed(1), efficiencyAfter: +(Math.min(100, effNow + (rng()*6+2))).toFixed(1) },
			{ date: '2024-06-01', method: rng()>0.5?'Manual':'Robot', waterUsed: +(rng()*0.2).toFixed(2), duration: 40 + Math.floor(rng()*40), efficiencyBefore: +(effNow - (rng()*8+4)).toFixed(1), efficiencyAfter: +(Math.min(100, effNow + (rng()*6+2))).toFixed(1) },
		],
		alerts: [
			{ id: id*100+1, priority: rng()>0.6?'high':(rng()>0.5?'medium':'low'), type: 'efficiency', message: 'Critical soiling loss detected! Efficiency below threshold', predictedDropDate: '2024-05-23', recommendation: 'Schedule cleaning within 48 hours' }
		],
		kpis: {
			currentEfficiency: +effNow.toFixed(1),
			soilingLoss: +(100 - effNow).toFixed(1),
			daysSinceLastCleaning: 3 + Math.floor(rng()*20),
			waterUsedYTD: +(rng()*0.5).toFixed(2),
			predictedOptimalCleaning: '2024-05-25',
			roiComparison: { aiSupported: 40000 + Math.floor(rng()*12000), manual: 35000 + Math.floor(rng()*10000) }
		}
	};
}

const farmsData = [
	createFarm(1, 'KSIA North Array', [24.9532, 46.6980], 'Saudi Arabia', 'Riyadh'),
	createFarm(2, 'KSIA South Array', [24.6132, 46.7280], 'Saudi Arabia', 'Riyadh'),
	createFarm(3, 'NEOM Desert Alpha', [28.5, 35.0], 'Saudi Arabia', 'Tabuk'),
	createFarm(4, 'Giga Riyadh West', [24.7, 46.2], 'Saudi Arabia', 'Riyadh'),
	createFarm(5, 'Dubai Solar Park A1', [24.953, 55.2], 'UAE', 'Dubai'),
	createFarm(6, 'Dubai Solar Park B2', [25.2, 55.3], 'UAE', 'Dubai'),
	createFarm(7, 'Abu Dhabi East', [24.4, 54.4], 'UAE', 'Abu Dhabi'),
	createFarm(8, 'Abu Dhabi West', [24.3, 53.9], 'UAE', 'Abu Dhabi'),
	createFarm(9, 'Muscat Ridge', [23.6, 58.4], 'Oman', 'Muscat'),
	createFarm(10, 'Salalah Coast', [17.0, 54.1], 'Oman', 'Dhofar'),
	createFarm(11, 'Cairo Delta', [30.0, 31.2], 'Egypt', 'Cairo'),
	createFarm(12, 'Alexandria Shore', [31.2, 29.9], 'Egypt', 'Alexandria'),
	createFarm(13, 'Rabat Atlas', [33.97, -6.85], 'Morocco', 'Rabat'),
	createFarm(14, 'Marrakesh Dunes', [31.63, -8.00], 'Morocco', 'Marrakesh'),
	createFarm(15, 'Doha Pearl Array', [25.29, 51.53], 'Qatar', 'Doha'),
];

export default farmsData;
