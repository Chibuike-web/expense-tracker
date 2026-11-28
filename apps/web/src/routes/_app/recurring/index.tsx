import { createFileRoute } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { Repeat } from "lucide-react";
import { page, panel } from "../../../ui-styles";
import { color, font, radius, size, space } from "../../../tokens.stylex";

const styles = stylex.create({
	header: {
		display: "flex",
		alignItems: { default: "flex-end", "@container (max-width: 800px)": "flex-start" },
		flexDirection: { default: "row", "@container (max-width: 800px)": "column" },
		gap: { default: space.xl, "@container (max-width: 800px)": space.md },
		justifyContent: "space-between",
		marginBottom: space.lg,
	},
	crumb: {
		alignItems: "center",
		color: color.inkFaint,
		display: "flex",
		fontSize: font.sizeSm,
		gap: space.xxs,
		marginBottom: space.xs,
	},
	title: {
		color: color.ink,
		fontSize: font.sizeXl,
		fontWeight: font.weightSemibold,
		lineHeight: font.leadingTight,
	},
	subtitle: {
		color: color.inkSoft,
		fontSize: font.sizeBase,
		lineHeight: font.leadingNormal,
		marginTop: space.xxs,
	},
	empty: {
		alignItems: "center",
		display: "flex",
		flexDirection: "column",
		gap: space.xs,
		paddingBlock: space.xxl,
		paddingInline: space.lg,
		textAlign: "center",
	},
	emptyIcon: {
		alignItems: "center",
		backgroundColor: color.surfaceMuted,
		borderRadius: radius.md,
		color: color.inkSoft,
		display: "inline-flex",
		height: size.controlLg,
		justifyContent: "center",
		marginBottom: space.xs,
		width: size.controlLg,
	},
	emptyTitle: { color: color.ink, fontSize: font.sizeBase, fontWeight: font.weightSemibold },
	emptyCopy: { color: color.inkFaint, fontSize: font.sizeBase, maxWidth: 420 },
});

export const Route = createFileRoute("/_app/recurring/")({
	component: RecurringPage,
});

function RecurringPage() {
	return (
		<div {...stylex.props(page.root)}>
			<header {...stylex.props(styles.header)}>
				<div>
					<p {...stylex.props(styles.crumb)}>Ledger</p>
					<h1 {...stylex.props(styles.title)}>Recurring</h1>
					<p {...stylex.props(styles.subtitle)}>Subscriptions, rent, and bills that repeat on a schedule.</p>
				</div>
			</header>

			<section {...stylex.props(panel.base, styles.empty)}>
				<span {...stylex.props(styles.emptyIcon)}>
					<Repeat size={18} />
				</span>
				<strong {...stylex.props(styles.emptyTitle)}>No recurring expenses yet</strong>
				<p {...stylex.props(styles.emptyCopy)}>Recurring expenses will appear here once you mark an expense as repeating.</p>
			</section>
		</div>
	);
}
