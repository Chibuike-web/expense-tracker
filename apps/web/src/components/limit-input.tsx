import * as stylex from "@stylexjs/stylex";
import { color, font, radius, shadow, size, space } from "../tokens.stylex";

const styles = stylex.create({
	input: {
		backgroundColor: color.surface,
		borderColor: { default: color.lineInput, ":focus": color.accentBorder },
		borderRadius: radius.full,
		borderStyle: "solid",
		borderWidth: 1,
		boxShadow: { default: "none", ":focus": shadow.focusRing },
		color: color.ink,
		fontFamily: "inherit",
		fontSize: font.sizeBase,
		fontVariantNumeric: "tabular-nums",
		height: size.controlLg,
		outlineStyle: "none",
		paddingInline: space.sm,
		width: "100%",
		"::placeholder": { color: color.inkFaint },
	},
});

type LimitInputProps = {
	label: string;
	value: string;
	onChange: (value: string) => void;
	autoFocus?: boolean;
	invalid?: boolean;
};

export function LimitInput({ label, value, onChange, autoFocus, invalid }: LimitInputProps) {
	return (
		<input
			{...stylex.props(styles.input)}
			aria-invalid={invalid}
			aria-label={label}
			autoComplete="off"
			autoFocus={autoFocus}
			inputMode="numeric"
			placeholder="₦"
			value={value}
			onChange={(event) => onChange(event.target.value.replace(/[^\d]/g, ""))}
		/>
	);
}
