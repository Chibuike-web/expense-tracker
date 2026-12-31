import * as stylex from "@stylexjs/stylex";
import type { ComponentProps, ReactNode } from "react";
import { color, font, space } from "../tokens.stylex";
import { EmptyIllustration } from "./empty-illustration";

const styles = stylex.create({
	root: {
		alignItems: "center",
		display: "flex",
		flexGrow: 1,
		flexDirection: "column",
		gap: space.xs,
		justifyContent: "center",
		minHeight: "50dvh",
		paddingBlock: space.xxl,
		textAlign: "center",
	},
	illustration: { marginBottom: space.xs },
	title: { color: color.ink, fontWeight: font.weightSemibold },
	copy: { color: color.inkSoft, lineHeight: font.leadingNormal, maxWidth: 360 },
	action: { marginTop: space.xs },
});

type EmptyStateProps = {
	illustration: ComponentProps<typeof EmptyIllustration>["name"];
	title: string;
	copy: string;
	action?: ReactNode;
};

export function EmptyState({ illustration, title, copy, action }: EmptyStateProps) {
	return (
		<section {...stylex.props(styles.root)}>
			<div {...stylex.props(styles.illustration)}>
				<EmptyIllustration name={illustration} />
			</div>
			<strong {...stylex.props(styles.title)}>{title}</strong>
			<p {...stylex.props(styles.copy)}>{copy}</p>
			{action && <div {...stylex.props(styles.action)}>{action}</div>}
		</section>
	);
}
