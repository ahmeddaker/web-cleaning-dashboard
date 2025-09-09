export default class SoilingPredictor {
	constructor(seed = 1) {
		this.seed = seed >>> 0;
	}

	predict(inputs) {
		// inputs: { history: [{efficiency}], weather: [{temp,humidity,wind}], dust: [...], daysSinceClean }
		const base = (inputs?.history?.slice(-7).reduce((a,c)=>a+(c.efficiency||90),0)/Math.max(1, Math.min(7, inputs?.history?.length||1))) || 92;
		const dustFactor = avg(inputs?.dust || []) * 5; // 0..5
		const weatherPenalty = (avgProp(inputs?.weather||[], 'wind') * 0.3) + (avgProp(inputs?.weather||[], 'humidity') * 0.02);
		const cleanBonus = Math.max(0, 5 - (inputs?.daysSinceClean||0)*0.1);
		const eff0 = Math.max(80, Math.min(100, base - dustFactor - weatherPenalty + cleanBonus));
		const series = Array.from({length: 7}, (_, i) => ({ day: i+1, eff: Math.max(80, Math.min(100, eff0 - i*0.4 + (noise(this)*1.2))) }));
		const conf = 0.75 + (noise(this)*0.1);
		const optimalDay = series.reduce((best, cur, i) => cur.eff > best.value ? { index: i, value: cur.eff } : best, { index: 0, value: -Infinity }).index + 1;
		const energyLoss = Math.max(0, (100 - eff0) * 1000);
		return {
			prediction: series,
			confidence: conf,
			optimalCleaningDay: optimalDay,
			estimatedEnergyLoss: energyLoss,
			explainability: {
				dustFactor,
				weatherPenalty,
				cleanBonus,
			}
		};
	}
}

function avg(arr) { if (!arr.length) return 0; return arr.reduce((a,c)=>a+c,0)/arr.length; }
function avgProp(arr, key) { if (!arr.length) return 0; return arr.reduce((a,c)=>a+(c[key]||0),0)/arr.length; }
function noise(ctx) { ctx.seed ^= ctx.seed<<13; ctx.seed ^= ctx.seed>>>17; ctx.seed ^= ctx.seed<<5; return ((ctx.seed>>>0)/4294967295 - 0.5); }

