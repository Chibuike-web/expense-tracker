import { Input as InputPrimitive } from "@base-ui/react/input";
import * as stylex from "@stylexjs/stylex";
import type { ComponentPropsWithRef } from "react";
import {
	color,
	font,
	motion,
	radius,
	shadow,
	size,
	space,
} from "../../../../../apps/web/src/tokens.stylex";

const styles = stylex.create({
	base: {
		backgroundColor: "transparent",
		borderColor: {
			default: color.lineInput,
			":hover": { default: color.lineInputHover, ":focus-visible": color.accentBorder },
			":focus-visible": color.accentBorder,
		},
		borderRadius: radius.md,
		borderStyle: "solid",
		borderWidth: 1,
		boxShadow: { default: "none", ":focus-visible": shadow.focusRing },
		color: color.ink,
		fontFamily: "inherit",
		fontSize: font.sizeBase,
		height: size.controlLg,
		minWidth: 0,
		outline: "none",
		paddingInline: space.sm,
		transition: {
			default: `border-color ${motion.fast}, box-shadow ${motion.fast}`,
			"@media (prefers-reduced-motion: reduce)": "none",
		},
		width: "100%",
		"::placeholder": { color: color.inkFaint },
		":disabled": { cursor: "not-allowed", opacity: 0.5 },
	},
	invalid: {
		borderColor: { default: color.negative, ":hover": color.negative, ":focus-visible": color.negative },
		boxShadow: { default: "none", ":focus-visible": `0 0 0 3px ${color.negativeSoft}` },
	},
});

type InputProps = Omit<ComponentPropsWithRef<typeof InputPrimitive>, "className" | "style"> & {
	sx?: stylex.StyleXStyles;
};

export function Input({ type = "text", sx, ...props }: InputProps) {
	const invalid = props["aria-invalid"] === true || props["aria-invalid"] === "true";
	return (
		<InputPrimitive
			type={type}
			data-slot="input"
			{...props}
			{...stylex.props(styles.base, invalid && styles.invalid, sx)}
		/>
	);
}
