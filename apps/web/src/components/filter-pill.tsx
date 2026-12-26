import * as stylex from "@stylexjs/stylex";
import { X } from "lucide-react";
import { categories } from "../categories";
import { color, font, motion, radius, size, space } from "../tokens.stylex";

const styles = stylex.create({
	pill: {
		alignItems: "center",
		borderColor: color.line,
		borderRadius: radius.full,
		borderStyle: "solid",
		borderWidth: 1,
		color: color.inkSoft,
		display: "inline-flex",
		fontWeight: font.weightMedium,
		gap: space.xs,
		height: size.controlLg,
		marginTop: space.sm,
		paddingInlineEnd: space.sm,
		paddingInlineStart: space.xxs,
	},
	remove: {
		alignItems: "center",
		backgroundColor: { default: color.iconChip, ":hover": color.iconChipHover },
		borderRadius: radius.full,
		borderWidth: 0,
		color: "inherit",
		cursor: "pointer",
		display: "inline-flex",
		height: size.controlXs,
		justifyContent: "center",
		padding: 0,
		transition: `background-color ${motion.fast}`,
		width: size.controlXs,
	},
	value: {
		borderInlineStartColor: color.line,
		borderInlineStartStyle: "solid",
		borderInlineStartWidth: 1,
		color: color.accentText,
		paddingInlineStart: space.xs,
	},
});

type FilterPillProps = {
	category: string;
	onRemove: () => void;
};

export function FilterPill({ category, onRemove }: FilterPillProps) {
	const selected = categories.find((option) => option.label.toLowerCase() === category.toLowerCase());

	return (
		<div {...stylex.props(styles.pill)}>
			<button {...stylex.props(styles.remove)} aria-label="Remove category filter" type="button" onClick={onRemove}>
				<X size={14} />
			</button>
			Category
			<span {...stylex.props(styles.value)}>{selected?.label ?? category}</span>
		</div>
	);
}
