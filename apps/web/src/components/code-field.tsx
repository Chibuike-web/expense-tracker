import { OtpField } from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { useId } from "react";
import { color, font, space } from "../tokens.stylex";
import { Collapse } from "./collapse";

const styles = stylex.create({
	note: {
		color: color.inkSoft,
		fontSize: font.sizeBase,
		lineHeight: font.lineLg,
		paddingBlockStart: space.insetSm,
		textAlign: "center",
	},
	error: { color: color.negative },
});

type CodeFieldProps = {
	value: string;
	hint?: string;
	error?: string;
	onChange: (value: string) => void;
	onComplete: (value: string) => void;
};

export function CodeField({ value, hint, error, onChange, onComplete }: CodeFieldProps) {
	const noteId = useId();

	return (
		<div>
			<OtpField
				aria-describedby={error || hint ? noteId : undefined}
				aria-label="Six-digit code"
				autoFocus
				invalid={Boolean(error)}
				value={value}
				onValueChange={onChange}
				onValueComplete={onComplete}
			/>
			<Collapse>
				{(error || hint) && (
					<p
						{...stylex.props(styles.note, Boolean(error) && styles.error)}
						id={noteId}
						role={error ? "alert" : undefined}
					>
						{error ?? hint}
					</p>
				)}
			</Collapse>
		</div>
	);
}
