const listeners = new Set();
let timers = [];

export function subscribeRealtime(listener) {
	listeners.add(listener);
	return () => listeners.delete(listener);
}

function emit(event) {
	for (const l of listeners) l(event);
}

export function startRealtime(farms) {
	stopRealtime();
	// Efficiency every 5s
	timers.push(setInterval(() => {
		const f = pickFarm(farms);
		emit({ dataType: 'efficiency', farmId: f.id, timestamp: Date.now(), payload: { delta: randomRange(-0.1, 0.3) } });
	}, 5000));
	// Weather every 30s
	timers.push(setInterval(() => {
		const f = pickFarm(farms);
		emit({ dataType: 'weather', farmId: f.id, timestamp: Date.now(), payload: { temp: randomRange(20,45), humidity: randomRange(10,70), wind: randomRange(0.5,6) } });
	}, 30000));
	// Robot position every 2s
	timers.push(setInterval(() => {
		const f = pickFarm(farms);
		emit({ dataType: 'robot', farmId: f.id, timestamp: Date.now(), payload: { x: Math.random()*100, y: Math.random()*100, status: ['idle','moving','cleaning'][Math.floor(Math.random()*3)] } });
	}, 2000));
	// Alerts random
	timers.push(setInterval(() => {
		const f = pickFarm(farms);
		if (Math.random() > 0.8) {
			emit({ dataType: 'alert', farmId: f.id, timestamp: Date.now(), payload: { priority: ['low','medium','high'][Math.floor(Math.random()*3)], message: 'Simulated dust event detected' } });
		}
	}, 15000));
}

export function stopRealtime() {
	for (const t of timers) clearInterval(t);
	timers = [];
}

function pickFarm(farms) {
	return farms[Math.floor(Math.random()*farms.length)];
}

function randomRange(min, max) {
	return Math.random()*(max-min)+min;
}

