interface ProgressBarProps {
	value: number;
	max: number;
}

export const ProgressBar = ({ value, max }: ProgressBarProps) => {
	const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
	return (
		<div className="w-full h-3 bg-background rounded-full overflow-hidden">
			<div
				className="h-full bg-gradient-to-r from-primary to-pulpe rounded-full transition-all duration-500"
				style={{ width: `${pct}%` }}
			/>
		</div>
	);
};
