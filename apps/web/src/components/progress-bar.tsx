import * as stylex from "@stylexjs/stylex";
import { useMeasure } from "../hooks/use-measure";
import { color } from "../tokens.stylex";

const partWidth = 7;
const partGap = 3;

const styles = stylex.create({
	bar: { display: "flex", gap: partGap, height: 18, width: "100%" },
	part: { backgroundColor: color.line, borderRadius: 2, flex: 1 },
	over: { backgroundColor: color.negative },
});

type ProgressBarProps = {
	value: number;
	max: number;
	fillSx: stylex.StyleXStyles;
	sx?: stylex.StyleXStyles;
};

export function ProgressBar({ value, max, fillSx, sx }: ProgressBarProps) {
	const [barRef, bar] = useMeasure<HTMLSpanElement>();
	const partCount = Math.round((bar.width + partGap) / (partWidth + partGap));
	const total = Math.max(value, max);
	const filledParts = Math.round((value / total) * partCount);
	const maxParts = Math.round((max / total) * partCount);

	return (
		<span {...stylex.props(styles.bar, sx)} ref={barRef}>
			{Array.from({ length: partCount }, (_, index) => (
				<span
					{...stylex.props(styles.part, index < filledParts && fillSx, index >= maxParts && styles.over)}
					key={index}
				/>
			))}
		</span>
	);
}
