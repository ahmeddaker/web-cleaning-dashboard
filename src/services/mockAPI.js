import { generateAODGrid, generateDustForecast, generate3DScene } from '../utils/mockDataGenerator.js';

function delay(ms) { return new Promise(res => setTimeout(res, ms)); }

const mockAPI = {
	getSatelliteData: async (bounds, seed=1) => {
		await delay(1000);
		return {
			aod: generateAODGrid(bounds, 30, 30, seed),
			dustForecast: generateDustForecast(7, true, seed+1),
		};
	},
	runMLPrediction: async (data, seed=2) => {
		await delay(2000);
		// Return a simple future efficiency curve
		const out = Array.from({length: 7}, (_, i) => ({ day: i+1, eff: Math.max(82, Math.min(100, (data?.baseEff ?? 92) - i*0.4 + (Math.random()-0.5)*1))) }));
		return { prediction: out, confidence: 0.78 };
	},
	get3DModelData: async (seed=3) => {
		await delay(1500);
		return generate3DScene(seed);
	}
};

export default mockAPI;

