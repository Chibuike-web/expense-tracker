import * as stylex from "@stylexjs/stylex";
import { Monitor, Moon, Sun } from "lucide-react";
import { useState } from "react";
import { color, font, radius, shadow, size, space } from "../tokens.stylex";

const styles = stylex.create({
	field: { alignItems: "flex-start", display: "flex", flexDirection: "column", gap: space.xs },
	label: { color: color.inkSoft, fontSize: font.sizeBase },
	hint: { color: color.inkFaint, fontSize: font.sizeSm },
	tabs: {
		backgroundColor: color.surfaceMuted,
		borderRadius: radius.md,
		display: "flex",
		gap: space.xxxs,
		padding: space.xxxs,
	},
	tab: {
		alignItems: "center",
		backgroundColor: "transparent",
		borderRadius: radius.sm,
		borderWidth: 0,
		color: color.inkSoft,
		cursor: "pointer",
		display: "flex",
		fontFamily: "inherit",
		fontSize: font.sizeBase,
		fontWeight: font.weightMedium,
		gap: space.xxs,
		height: size.controlSm,
		paddingInline: space.sm,
	},
	tabActive: { backgroundColor: color.surfaceSelected, boxShadow: shadow.tab, color: color.ink },
});

const themes = [
	{ value: "system", label: "System", Icon: Monitor },
	{ value: "light", label: "Light", Icon: Sun },
	{ value: "dark", label: "Dark", Icon: Moon },
];

export function ThemeTabs() {
	const [theme, setTheme] = useState(() => localStorage.getItem("theme") ?? "system");

	const changeTheme = (value: string) => {
		setTheme(value);
		if (value === "system") {
			localStorage.removeItem("theme");
			document.documentElement.style.colorScheme = "";
		} else {
			localStorage.setItem("theme", value);
			document.documentElement.style.colorScheme = value;
		}
	};

	return (
		<div {...stylex.props(styles.field)}>
			<span {...stylex.props(styles.label)}>Theme</span>
			<div {...stylex.props(styles.tabs)} role="group" aria-label="Theme">
				{themes.map(({ value, label, Icon }) => (
					<button
						{...stylex.props(styles.tab, theme === value && styles.tabActive)}
						key={value}
						aria-pressed={theme === value}
						type="button"
						onClick={() => changeTheme(value)}
					>
						<Icon size={16} /> {label}
					</button>
				))}
			</div>
			<span {...stylex.props(styles.hint)}>Changes right away, on this device only.</span>
		</div>
	);
}
