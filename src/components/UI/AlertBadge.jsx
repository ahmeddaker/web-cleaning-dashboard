export default function AlertBadge({ priority = 'low' }) {
	const color = priority === 'high' ? 'bg-solar-danger' : priority === 'medium' ? 'bg-solar-warning' : 'bg-solar-secondary';
	return <span className={`inline-block w-2 h-2 rounded-full ${color}`} aria-label={`alert-${priority}`} />;
}

