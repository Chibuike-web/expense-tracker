import { Link, linkOptions } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { ChartNoAxesColumnIncreasing, Gauge, LayoutGrid, Receipt, Repeat } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import {
	color,
	font,
	layer,
	motion as motionTokens,
	radius,
	shadow,
	size,
	space,
} from "../tokens.stylex";

const items = [
	{ label: "Overview", icon: LayoutGrid, link: linkOptions({ to: "/dashboard" }) },
	{ label: "Expenses", icon: Receipt, link: linkOptions({ to: "/expenses", search: { page: 1 } }) },
	{ label: "Recurring", icon: Repeat, link: linkOptions({ to: "/recurring" }) },
	{ label: "Reports", icon: ChartNoAxesColumnIncreasing, link: linkOptions({ to: "/reports" }) },
	{ label: "Budgets", icon: Gauge, link: linkOptions({ to: "/budgets" }) },
];

export const bottomNavPaths: string[] = items.map((item) => item.link.to);

const styles = stylex.create({
	nav: {
		alignItems: "center",
		backgroundColor: color.surfaceRaised,
		borderColor: color.line,
		borderRadius: radius.full,
		borderStyle: "solid",
		borderWidth: 1,
		bottom: `calc(${space.lg} + env(safe-area-inset-bottom))`,
		boxShadow: shadow.raised,
		display: { default: "none", "@media (max-width: 720px)": "flex" },
		gap: space.xxs,
		left: "50%",
		overflow: "hidden",
		padding: space.xxs,
		position: "fixed",
		transform: "translateX(-50%)",
		zIndex: layer.bar,
	},
	item: {
		alignItems: "center",
		backgroundColor: "transparent",
		borderRadius: radius.full,
		color: { default: color.inkSoft, ":hover": color.ink },
		display: "inline-flex",
		fontSize: font.sizeBase,
		fontWeight: font.weightMedium,
		height: size.controlLg,
		justifyContent: "center",
		minWidth: size.controlXxl,
		paddingInline: space.sm,
		position: "relative",
		textDecoration: "none",
		transition: {
			default: `color ${motionTokens.fast}`,
			"@media (prefers-reduced-motion: reduce)": "none",
		},
		whiteSpace: "nowrap",
		":focus-visible": {
			outlineColor: color.focusOutline,
			outlineOffset: 2,
			outlineStyle: "solid",
			outlineWidth: 2,
		},
	},
	itemActive: { color: color.ink },
	pill: {
		backgroundColor: color.surfaceMuted,
		borderRadius: radius.full,
		inset: 0,
		position: "absolute",
	},
	content: {
		alignItems: "center",
		display: "inline-flex",
		gap: space.xs,
		position: "relative",
	},
	icon: { display: "inline-flex" },
	iconActive: { color: color.accentText },
	label: {
		opacity: 0,
		pointerEvents: "none",
		position: "absolute",
		transform: { default: "translateX(12px)", "@media (prefers-reduced-motion: reduce)": "none" },
	},
	labelActive: {
		opacity: 1,
		position: "static",
		transform: "translateX(0)",
		transition: `opacity ${motionTokens.reveal}, transform ${motionTokens.reveal}`,
	},
});

// The active pill slides between links whose widths change as the label appears,
// which needs runtime layout measurement that CSS transitions can't provide.
const transition = { duration: 0.35, ease: [0.2, 0, 0, 1] } as const;

export function BottomNav() {
	return (
		<MotionConfig transition={transition} reducedMotion="user">
			<nav {...stylex.props(styles.nav)} aria-label="Primary">
				{items.map(({ label, icon: Icon, link }) => (
					<Link
						key={label}
						{...link}
						{...stylex.props(styles.item)}
						activeProps={stylex.props(styles.item, styles.itemActive)}
						aria-label={label}
					>
						{({ isActive }) => (
							<>
								{isActive ? (
									<motion.span layoutId="bottom-nav-pill" {...stylex.props(styles.pill)} />
								) : null}
								<motion.span layout="position" {...stylex.props(styles.content)}>
									<span {...stylex.props(styles.icon, isActive && styles.iconActive)}>
										<Icon size={18} />
									</span>
									<span {...stylex.props(styles.label, isActive && styles.labelActive)}>
										{label}
									</span>
								</motion.span>
							</>
						)}
					</Link>
				))}
			</nav>
		</MotionConfig>
	);
}
