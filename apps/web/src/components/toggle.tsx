import * as stylex from "@stylexjs/stylex";
import { color, radius } from "../tokens.stylex";

const styles = stylex.create({
	toggle: {
		backgroundColor: { default: color.lineStrong, ":is([aria-checked=true])": color.accent },
		borderRadius: radius.full,
		borderWidth: 0,
		cursor: "pointer",
		flex: "none",
		height: 24,
		padding: 2,
		position: "relative",
		width: 40,
	},
	knob: {
		backgroundColor: color.onAccent,
		borderRadius: radius.full,
		display: "block",
		height: 20,
		transform: "translateX(0)",
		transition: "transform 140ms ease",
		width: 20,
	},
	knobOn: { transform: "translateX(16px)" },
});

type ToggleProps = {
	checked: boolean;
	label: string;
	onChange: (checked: boolean) => void;
};

export function Toggle({ checked, label, onChange }: ToggleProps) {
	return (
		<button
			{...stylex.props(styles.toggle)}
			aria-checked={checked}
			aria-label={label}
			role="switch"
			type="button"
			onClick={() => onChange(!checked)}
		>
			<span {...stylex.props(styles.knob, checked && styles.knobOn)} />
		</button>
	);
}
