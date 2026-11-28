import * as stylex from "@stylexjs/stylex";
import type { ComponentPropsWithRef } from "react";
import { color, font, space } from "../../../../../apps/web/src/tokens.stylex";

const styles = stylex.create({
	base: {
		alignItems: "center",
		color: color.inkSoft,
		display: "flex",
		fontSize: font.sizeBase,
		fontWeight: font.weightMedium,
		gap: space.xs,
		lineHeight: font.leadingNone,
		userSelect: "none",
	},
});

type LabelProps = Omit<ComponentPropsWithRef<"label">, "className" | "style"> & {
	sx?: stylex.StyleXStyles;
};

export function Label({ sx, ...props }: LabelProps) {
	return <label data-slot="label" {...props} {...stylex.props(styles.base, sx)} />;
}
