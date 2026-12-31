import { Button } from "@expensetracker/ui";
import { Link } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { CircleAlert } from "lucide-react";
import { color, font, radius, size, space } from "../tokens.stylex";

const styles = stylex.create({
	banner: {
		alignItems: "center",
		borderColor: color.line,
		borderRadius: radius.lg,
		borderStyle: "solid",
		borderWidth: 1,
		columnGap: space.sm,
		display: "grid",
		gridTemplateColumns: { default: "auto 1fr auto", "@container (max-width: 640px)": "auto 1fr" },
		marginBottom: space.md,
		paddingBlock: space.sm,
		paddingInline: space.md,
		rowGap: space.sm,
	},
	icon: {
		alignItems: "center",
		alignSelf: { default: "center", "@container (max-width: 640px)": "start" },
		backgroundColor: color.negativeSoft,
		borderRadius: radius.full,
		color: color.negative,
		display: "inline-flex",
		height: size.controlMd,
		justifyContent: "center",
		width: size.controlMd,
	},
	text: { display: "flex", flexDirection: "column", gap: space.xxxs, minWidth: 0 },
	title: { color: color.ink, fontWeight: font.weightSemibold },
	copy: { color: color.inkSoft },
	actions: {
		alignItems: "center",
		display: "flex",
		gap: space.xs,
		gridColumn: { default: "auto", "@container (max-width: 640px)": "1 / -1" },
	},
	action: { flexGrow: { default: 0, "@container (max-width: 640px)": 1 } },
	link: {
		alignItems: "center",
		borderRadius: radius.full,
		color: { default: color.inkSoft, ":hover": color.ink },
		display: "inline-flex",
		fontWeight: font.weightMedium,
		height: size.controlLg,
		justifyContent: "center",
		paddingInline: space.sm,
		whiteSpace: "nowrap",
	},
});

const naira = new Intl.NumberFormat("en-NG", {
	style: "currency",
	currency: "NGN",
	maximumFractionDigits: 0,
});

type OverLimitBannerProps = {
	category: string;
	overBy: number;
	unassigned: number;
	onRaise: () => void;
};

export function OverLimitBanner({ category, overBy, unassigned, onRaise }: OverLimitBannerProps) {
	return (
		<section {...stylex.props(styles.banner)} aria-label={`${category} is over its limit`}>
			<span {...stylex.props(styles.icon)}>
				<CircleAlert size={16} />
			</span>
			<div {...stylex.props(styles.text)}>
				<strong {...stylex.props(styles.title)}>
					{category} is {naira.format(overBy)} over its limit
				</strong>
				<span {...stylex.props(styles.copy)}>
					{unassigned >= overBy
						? `You have ${naira.format(unassigned)} not assigned that can cover it.`
						: "Raising it means lowering another limit."}
				</span>
			</div>
			<div {...stylex.props(styles.actions)}>
				<Link {...stylex.props(styles.link, styles.action)} search={{ category: [category], page: 1 }} to="/expenses">
					See expenses
				</Link>
				<Button variant="secondary" size="sm" sx={styles.action} type="button" onClick={onRaise}>
					Raise limit
				</Button>
			</div>
		</section>
	);
}
