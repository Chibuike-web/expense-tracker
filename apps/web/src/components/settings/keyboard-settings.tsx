import * as stylex from "@stylexjs/stylex";
import { color, font, radius, size, space } from "../../tokens.stylex";
import { SettingRow } from "./setting-row";

const styles = stylex.create({
	keys: { display: "flex", gap: space.xxs },
	key: {
		alignItems: "center",
		borderColor: color.line,
		borderRadius: radius.sm,
		borderStyle: "solid",
		borderWidth: 1,
		color: color.inkSoft,
		display: "inline-flex",
		fontFamily: "inherit",
		fontSize: font.sizeSm,
		height: size.controlXs,
		justifyContent: "center",
		minWidth: size.controlXs,
		paddingInline: space.insetXs,
	},
});

const modifier = /mac/i.test(navigator.platform) ? "⌘" : "Ctrl";

const shortcuts = [
	{ title: "Search", hint: "Everywhere except Settings.", key: "K" },
	{ title: "Collapse sidebar", key: "B" },
];

export function KeyboardSettings() {
	return (
		<div>
			{shortcuts.map((shortcut) => (
				<SettingRow key={shortcut.title} title={shortcut.title} hint={shortcut.hint}>
					<span {...stylex.props(styles.keys)}>
						<kbd {...stylex.props(styles.key)}>{modifier}</kbd>
						<kbd {...stylex.props(styles.key)}>{shortcut.key}</kbd>
					</span>
				</SettingRow>
			))}
		</div>
	);
}
