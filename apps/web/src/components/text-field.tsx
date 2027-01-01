import * as stylex from "@stylexjs/stylex";
import { useId } from "react";
import { color, font, radius, shadow, size, space } from "../tokens.stylex";
import { Collapse } from "./collapse";

const styles = stylex.create({
	field: { display: "flex", flexDirection: "column", minWidth: 0 },
	label: { color: color.inkSoft, fontSize: font.sizeBase, marginBlockEnd: space.xs },
	input: {
		backgroundColor: "transparent",
		borderColor: { default: color.line, ":focus": color.accentBorder },
		borderRadius: radius.full,
		borderStyle: "solid",
		borderWidth: 1,
		boxShadow: { default: "none", ":focus": shadow.focusRing },
		color: color.ink,
		fontFamily: "inherit",
		fontSize: font.sizeBase,
		height: size.controlLg,
		outlineStyle: "none",
		paddingInline: space.sm,
		width: "100%",
	},
	invalid: { borderColor: color.negative },
	note: { color: color.inkFaint, fontSize: font.sizeSm, paddingBlockStart: space.xs },
	error: { color: color.negative },
});

type TextFieldProps = {
	label: string;
	value: string;
	onChange: (value: string) => void;
	type?: "text" | "email" | "password";
	hint?: string;
	error?: string;
	autoFocus?: boolean;
	autoComplete?: string;
};

export function TextField({ label, value, onChange, type = "text", hint, error, autoFocus, autoComplete }: TextFieldProps) {
	const id = useId();

	return (
		<div {...stylex.props(styles.field)}>
			<label {...stylex.props(styles.label)} htmlFor={id}>
				{label}
			</label>
			<input
				{...stylex.props(styles.input, Boolean(error) && styles.invalid)}
				aria-describedby={error || hint ? `${id}-note` : undefined}
				aria-invalid={Boolean(error)}
				autoComplete={autoComplete}
				autoFocus={autoFocus}
				id={id}
				type={type}
				value={value}
				onChange={(event) => onChange(event.target.value)}
			/>
			<Collapse>
				{(error || hint) && (
					<p {...stylex.props(styles.note, Boolean(error) && styles.error)} id={`${id}-note`}>
						{error ?? hint}
					</p>
				)}
			</Collapse>
		</div>
	);
}
