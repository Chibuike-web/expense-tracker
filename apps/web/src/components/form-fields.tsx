import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";
import { motion, space } from "../tokens.stylex";

const styles = stylex.create({
	fields: {
		borderWidth: 0,
		display: "flex",
		flexDirection: "column",
		gap: space.md,
		margin: 0,
		minWidth: 0,
		opacity: { default: 1, ":disabled": 0.5 },
		padding: 0,
		transition: `opacity ${motion.fast}`,
	},
});

type FormFieldsProps = {
	disabled: boolean;
	children: ReactNode;
	sx?: stylex.StyleXStyles;
};

export function FormFields({ disabled, children, sx }: FormFieldsProps) {
	return (
		<fieldset {...stylex.props(styles.fields, sx)} disabled={disabled}>
			{children}
		</fieldset>
	);
}
