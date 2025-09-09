/** @type {import('tailwindcss').Config} */
export default {
	content: [
		'./index.html',
		'./src/**/*.{js,jsx,ts,tsx}',
	],
	darkMode: 'media',
	theme: {
		extend: {
			colors: {
				solar: {
					primary: '#FFA500',
					secondary: '#4A90E2',
					success: '#52C41A',
					warning: '#FAAD14',
					danger: '#F5222D',
					dark: '#001529',
					light: '#F0F2F5'
				}
			}
		}
	},
	plugins: [
		function({ addUtilities }) {
			addUtilities({
				'.satellite-overlay': {
					'mix-blend-mode': 'multiply',
					opacity: '0.7'
				},
				'.heatmap-gradient': {
					'background': 'linear-gradient(to right, #22c55e, #eab308, #ef4444)'
				},
				'.glass-effect': {
					'backdrop-filter': 'blur(10px)',
					'background': 'rgba(255,255,255,0.1)'
				}
			});
		}
	]
};
