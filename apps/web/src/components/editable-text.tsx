import * as stylex from "@stylexjs/stylex";
import { color, shadow } from "../tokens.stylex";
import { cell } from "../ui-styles";

const styles = stylex.create({
	input: {
		backgroundColor: { default: "transparent", ":hover": color.surface, ":focus": color.surface },
		borderColor: { default: "transparent", ":hover": color.lineStrong, ":focus": color.accentBorder },
		boxShadow: { default: "none", ":focus": shadow.focusRing },
		cursor: "text",
		fieldSizing: "content",
		outlineStyle: "none",
		textOverflow: "ellipsis",
	},
});

type EditableTextProps = {
	label: string;
	value: string;
	onSave: (value: string) => void;
	inputMode?: "text" | "decimal";
	sx?: stylex.StyleXStyles;
};

export function EditableText({ label, value, onSave, inputMode = "text", sx }: EditableTextProps) {
	return (
		<input
			{...stylex.props(cell.editable, styles.input, sx)}
			aria-label={label}
			autoComplete="off"
			defaultValue={value}
			inputMode={inputMode}
			key={value}
			title={value}
			onBlur={(event) => {
				const next = event.target.value.trim();
				event.target.value = value;
				if (next && next !== value) onSave(next);
			}}
			onFocus={(event) => {
				if (inputMode === "decimal") event.target.select();
			}}
			onKeyDown={(event) => {
				if (event.key === "Escape") event.currentTarget.value = value;
				if (event.key === "Escape" || event.key === "Enter") event.currentTarget.blur();
			}}
		/>
	);
}
