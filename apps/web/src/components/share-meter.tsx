import * as stylex from "@stylexjs/stylex";
import { color, font, radius, space } from "../tokens.stylex";

const styles = stylex.create({
	root: { display: "grid", gap: space.xxs },
	label: {
		color: color.inkSoft,
		fontSize: font.sizeSm,
		fontWeight: font.weightMedium,
		lineHeight: font.leadingTight,
	},
	track: { display: "grid", gap: 3, gridTemplateColumns: "repeat(5, minmax(0, 1fr))" },
	segment: {
		backgroundColor: color.surfaceMuted,
		borderRadius: radius.full,
		height: 7,
		overflow: "hidden",
	},
	fill: { backgroundColor: color.accent, display: "block", height: "100%" },
});

export function ShareMeter({ share }: { share: number }) {
	return (
		<span {...stylex.props(styles.root)} aria-hidden="true">
			<span {...stylex.props(styles.label)}>{share.toFixed(1)}%</span>
			<span {...stylex.props(styles.track)}>
				{[0, 1, 2, 3, 4].map((segment) => (
					<span {...stylex.props(styles.segment)} key={segment}>
						<span
							{...stylex.props(styles.fill)}
							style={{ width: `${Math.min(Math.max(share / 2 - segment * 10, 0), 10) * 10}%` }}
						/>
					</span>
				))}
			</span>
		</span>
	);
}
