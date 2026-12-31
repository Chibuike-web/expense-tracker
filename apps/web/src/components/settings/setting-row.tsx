import { useLocation } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";
import { settingId } from "../../settings-pages";
import { color, font, radius, space } from "../../tokens.stylex";

const flash = stylex.keyframes({ "0%, 60%": { opacity: 1 }, "100%": { opacity: 0 } });

const styles = stylex.create({
	row: {
		alignItems: "center",
		borderTopColor: color.line,
		borderTopStyle: "solid",
		borderTopWidth: { default: 1, ":first-child": 0 },
		display: "flex",
		gap: space.md,
		justifyContent: "space-between",
		minHeight: 64,
		paddingBlock: space.sm,
	},
	found: {
		isolation: "isolate",
		position: "relative",
		"::before": {
			animationDuration: "1.6s",
			animationName: flash,
			animationTimingFunction: "ease",
			backgroundColor: color.surfaceMuted,
			borderRadius: radius.lg,
			content: "''",
			insetBlock: 4,
			insetInline: -12,
			opacity: 0,
			position: "absolute",
			zIndex: -1,
		},
	},
	text: { display: "flex", flexDirection: "column", gap: space.xxxs, minWidth: 0 },
	title: { color: color.ink, fontWeight: font.weightMedium },
	hint: { color: color.inkFaint, fontSize: font.sizeSm },
});

type SettingRowProps = {
	title: string;
	hint?: string;
	children: ReactNode;
};

export function SettingRow({ title, hint, children }: SettingRowProps) {
	const id = settingId(title);
	const isFound = useLocation({ select: (location) => location.hash === id });

	return (
		<div {...stylex.props(styles.row, isFound && styles.found)} id={id}>
			<div {...stylex.props(styles.text)}>
				<span {...stylex.props(styles.title)}>{title}</span>
				{hint && <span {...stylex.props(styles.hint)}>{hint}</span>}
			</div>
			{children}
		</div>
	);
}
