import { OTPField as BaseOtpField } from "@base-ui/react/otp-field";
import * as stylex from "@stylexjs/stylex";
import type { ComponentPropsWithRef } from "react";
import { color, font, radius, shadow, space } from "../../../../../apps/web/src/tokens.stylex";

const styles = stylex.create({
	root: { alignItems: "center", display: "flex", gap: space.xs },
	input: {
		backgroundColor: "transparent",
		borderColor: { default: color.line, ":focus": color.accent },
		borderRadius: radius.lg,
		borderStyle: "solid",
		borderWidth: 1,
		boxShadow: { default: "none", ":focus": shadow.focusRing },
		color: color.ink,
		flex: 1,
		fontFamily: "inherit",
		fontSize: font.sizeXl,
		fontVariantNumeric: "tabular-nums",
		fontWeight: font.weightSemibold,
		height: 52,
		minWidth: 0,
		outlineStyle: "none",
		padding: 0,
		textAlign: "center",
	},
	invalid: { borderColor: color.negative, color: color.negative },
	dash: {
		backgroundColor: color.lineStrong,
		borderRadius: radius.full,
		flexShrink: 0,
		height: 2,
		width: 8,
	},
});

type OtpFieldProps = Omit<ComponentPropsWithRef<typeof BaseOtpField.Root>, "children" | "className" | "length" | "style"> & {
	autoFocus?: boolean;
	invalid?: boolean;
};

export function OtpField({ autoFocus, invalid = false, ...props }: OtpFieldProps) {
	const inputProps = {
		...stylex.props(styles.input, invalid && styles.invalid),
		"aria-invalid": invalid,
	};

	return (
		<BaseOtpField.Root {...props} {...stylex.props(styles.root)} length={6}>
			<BaseOtpField.Input {...inputProps} aria-label="Digit 1" autoFocus={autoFocus} />
			<BaseOtpField.Input {...inputProps} aria-label="Digit 2" />
			<BaseOtpField.Input {...inputProps} aria-label="Digit 3" />
			<BaseOtpField.Separator {...stylex.props(styles.dash)} />
			<BaseOtpField.Input {...inputProps} aria-label="Digit 4" />
			<BaseOtpField.Input {...inputProps} aria-label="Digit 5" />
			<BaseOtpField.Input {...inputProps} aria-label="Digit 6" />
		</BaseOtpField.Root>
	);
}
