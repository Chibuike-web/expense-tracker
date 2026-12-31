import * as stylex from "@stylexjs/stylex";
import { categories } from "../categories";
import { radius, size } from "../tokens.stylex";

const styles = stylex.create({
	tile: {
		alignItems: "center",
		borderRadius: radius.full,
		display: "inline-flex",
		height: size.controlMd,
		justifyContent: "center",
		width: size.controlMd,
	},
});

type CategoryTileProps = {
	category: string;
	sx?: stylex.StyleXStyles;
};

export function CategoryTile({ category, sx }: CategoryTileProps) {
	const match = categories.find((option) => option.label === category);
	if (!match) return null;

	return (
		<span {...stylex.props(styles.tile, match.tile, sx)}>
			<match.icon size={16} />
		</span>
	);
}
