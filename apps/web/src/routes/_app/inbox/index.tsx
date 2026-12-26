import { Button } from "@expensetracker/ui";
import { Link, createFileRoute } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { Bell, CalendarClock, ChartColumn, ChartPie, CheckCheck, Repeat2, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";
import { useState, useTransition } from "react";
import { page } from "../../../ui-styles";
import { color, font, motion, radius, shadow, size, space } from "../../../tokens.stylex";

const styles = stylex.create({
	header: {
		alignItems: "center",
		borderBottomColor: color.line,
		borderBottomStyle: "solid",
		borderBottomWidth: { default: 1, "@media (max-width: 720px)": 0 },
		boxSizing: "content-box",
		columnGap: space.xl,
		display: "flex",
		flexWrap: "wrap",
		justifyContent: "space-between",
		minHeight: size.controlLg,
		paddingBlockEnd: { default: space.xs, "@media (max-width: 720px)": 0 },
		paddingBlockStart: { default: space.xs, "@media (max-width: 720px)": space.lg },
		paddingInline: { default: space.xl, "@media (max-width: 720px)": space.md },
		rowGap: space.md,
	},
	title: {
		color: color.ink,
		fontSize: font.sizeHeading,
		fontWeight: font.weightSemibold,
		lineHeight: font.leadingTight,
	},
	tabs: {
		backgroundColor: color.surfaceMuted,
		borderRadius: radius.full,
		display: "inline-flex",
		gap: space.xxxs,
		padding: space.xxxs,
		width: { default: "auto", "@media (max-width: 720px)": "100%" },
	},
	tab: {
		alignItems: "center",
		backgroundColor: "transparent",
		borderRadius: radius.full,
		borderWidth: 0,
		color: color.inkFaint,
		cursor: "pointer",
		display: "inline-flex",
		flexBasis: { default: "auto", "@media (max-width: 720px)": 0 },
		flexGrow: { default: 0, "@media (max-width: 720px)": 1 },
		fontFamily: "inherit",
		fontSize: font.sizeBase,
		fontWeight: font.weightMedium,
		gap: 6,
		height: size.controlMd,
		justifyContent: "center",
		paddingInline: space.sm,
	},
	tabActive: {
		backgroundColor: color.surfaceSelected,
		boxShadow: shadow.tab,
		color: color.ink,
	},
	tabCount: { color: color.inkFaint, fontVariantNumeric: "tabular-nums" },
	pending: { opacity: 0.6, transition: `opacity ${motion.fast}` },
	groupTitle: {
		color: color.inkSoft,
		fontSize: font.sizeSm,
		fontWeight: font.weightMedium,
		marginBlock: `${space.lg} ${space.xs}`,
	},
	list: {
		borderColor: color.line,
		borderRadius: radius.lg,
		borderStyle: "solid",
		borderWidth: 1,
		overflow: "hidden",
	},
	item: {
		alignItems: "center",
		backgroundColor: { default: color.surface, ":hover": color.surfaceHover },
		borderBottomColor: color.line,
		borderBottomStyle: "solid",
		borderBottomWidth: { default: 1, ":last-child": 0 },
		display: "flex",
		gap: space.md,
		minHeight: 68,
		paddingBlock: space.sm,
		paddingInline: space.lg,
		transition: `background-color ${motion.fast}`,
	},
	tile: {
		alignItems: "center",
		background: `linear-gradient(180deg, color-mix(in srgb, currentColor 6%, ${color.surface}), color-mix(in srgb, currentColor 16%, ${color.surface}))`,
		borderRadius: radius.md,
		boxShadow:
			"inset 0 0 0 1px color-mix(in srgb, currentColor 20%, transparent), inset 0 1px 0 light-dark(oklch(100% 0 0 / 90%), oklch(100% 0 0 / 8%)), 0 1px 2px color-mix(in srgb, currentColor 18%, transparent)",
		display: "inline-flex",
		flex: "none",
		height: 36,
		justifyContent: "center",
		width: 36,
	},
	negative: { color: color.negative },
	warning: { color: color.warning },
	accent: { color: color.accentText },
	purple: { color: color.tagPurple },
	pink: { color: color.tagPink },
	text: { display: "flex", flex: 1, flexDirection: "column", gap: 3, minWidth: 0 },
	itemTitle: {
		color: color.inkSoft,
		fontSize: font.sizeBase,
		fontWeight: font.weightMedium,
		lineHeight: 1.3,
		overflow: "hidden",
		textOverflow: "ellipsis",
		whiteSpace: "nowrap",
	},
	itemTitleUnread: { color: color.ink, fontWeight: font.weightSemibold },
	itemDescription: {
		color: color.inkFaint,
		fontSize: font.sizeSm,
		lineHeight: 1.35,
		overflow: "hidden",
		textOverflow: "ellipsis",
		whiteSpace: "nowrap",
	},
	meta: { alignItems: "center", display: "flex", flex: "none", gap: space.sm },
	time: {
		color: color.inkFaint,
		fontSize: font.sizeSm,
		fontVariantNumeric: "tabular-nums",
		whiteSpace: "nowrap",
	},
	dot: {
		backgroundColor: color.accent,
		borderRadius: radius.full,
		height: 8,
		width: 8,
	},
	dotRead: { visibility: "hidden" },
	empty: {
		alignItems: "center",
		display: "flex",
		flexDirection: "column",
		gap: space.xs,
		paddingBlock: space.xxxl,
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
	emptyTitle: { color: color.ink, fontWeight: font.weightSemibold },
	emptyCopy: { color: color.inkFaint },
});

type Notification = {
	id: number;
	group: "Today" | "Earlier this week" | "Earlier";
	tone: "negative" | "warning" | "accent" | "purple" | "pink";
	icon: ReactNode;
	title: string;
	description: string;
	time: string;
	alert: boolean;
	read: boolean;
};

const initial: Notification[] = [
	{
		id: 1,
		group: "Today",
		tone: "negative",
		icon: <TriangleAlert size={16} />,
		title: "Transport went over its ₦60,000 limit",
		description: "You're ₦5,000 over for August.",
		time: "9:40 AM",
		alert: true,
		read: false,
	},
	{
		id: 2,
		group: "Today",
		tone: "purple",
		icon: <CalendarClock size={16} />,
		title: "Rent of ₦180,000 is due on Sep 1",
		description: "It will be added for you on the day.",
		time: "8:00 AM",
		alert: false,
		read: false,
	},
	{
		id: 3,
		group: "Earlier this week",
		tone: "warning",
		icon: <ChartPie size={16} />,
		title: "Housing is at 90% of its limit",
		description: "₦20,000 left for August.",
		time: "Yesterday",
		alert: true,
		read: false,
	},
	{
		id: 4,
		group: "Earlier this week",
		tone: "warning",
		icon: <ChartPie size={16} />,
		title: "Food is at 80% of its limit",
		description: "₦24,000 left for August.",
		time: "Wed",
		alert: true,
		read: true,
	},
	{
		id: 5,
		group: "Earlier this week",
		tone: "accent",
		icon: <ChartColumn size={16} />,
		title: "Your weekly summary is ready",
		description: "You spent ₦96,700, 12% less than the week before.",
		time: "Mon",
		alert: false,
		read: true,
	},
	{
		id: 6,
		group: "Earlier",
		tone: "pink",
		icon: <Repeat2 size={16} />,
		title: "Pulse Gym renewed for ₦25,000",
		description: "Added to Lifestyle.",
		time: "Aug 6",
		alert: false,
		read: true,
	},
];

const groups = ["Today", "Earlier this week", "Earlier"] as const;

type Filter = "all" | "unread" | "alerts";

export const Route = createFileRoute("/_app/inbox/")({
	component: InboxPage,
});

function InboxPage() {
	const [items, setItems] = useState(initial);
	const [filter, setFilter] = useState<Filter>("all");
	const [isPending, startFilter] = useTransition();

	const unread = items.filter((item) => !item.read).length;
	const alerts = items.filter((item) => item.alert).length;
	const visible = items.filter(
		(item) => filter === "all" || (filter === "unread" ? !item.read : item.alert),
	);

	const tabs: { id: Filter; label: string; count: number }[] = [
		{ id: "all", label: "All", count: items.length },
		{ id: "unread", label: "Unread", count: unread },
		{ id: "alerts", label: "Alerts", count: alerts },
	];

	return (
		<>
			<header {...stylex.props(styles.header)}>
				<h1 {...stylex.props(styles.title)}>Inbox</h1>
				<Button
					variant="tertiary"
					size="sm"
					type="button"
					disabled={unread === 0}
					onClick={() => setItems((previous) => previous.map((item) => ({ ...item, read: true })))}
				>
					<CheckCheck size={16} />
					Mark all as read
				</Button>
			</header>
			<div {...stylex.props(page.root, page.withoutBottomNav)}>
				<div {...stylex.props(styles.tabs)} role="tablist" aria-label="Inbox filter">
					{tabs.map((tab) => (
						<button
							{...stylex.props(styles.tab, filter === tab.id && styles.tabActive)}
							aria-selected={filter === tab.id}
							key={tab.id}
							role="tab"
							type="button"
							onClick={() => startFilter(() => setFilter(tab.id))}
						>
							{tab.label} <span {...stylex.props(styles.tabCount)}>{tab.count}</span>
						</button>
					))}
				</div>

				{visible.length === 0 && (
					<section {...stylex.props(styles.empty, isPending && styles.pending)}>
						<span {...stylex.props(styles.emptyIcon)}>
							<Bell size={18} />
						</span>
						<strong {...stylex.props(styles.emptyTitle)}>You're all caught up</strong>
						<p {...stylex.props(styles.emptyCopy)}>New alerts and updates will appear here.</p>
					</section>
				)}

				{groups.map((group) => {
					const rows = visible.filter((item) => item.group === group);
					if (rows.length === 0) return null;

					return (
						<section {...stylex.props(isPending && styles.pending)} key={group}>
							<h2 {...stylex.props(styles.groupTitle)}>{group}</h2>
							<div {...stylex.props(styles.list)}>
								{rows.map((item) => (
									<div
										{...stylex.props(styles.item)}
										key={item.id}
										onClick={() =>
											setItems((previous) =>
												previous.map((row) => (row.id === item.id ? { ...row, read: true } : row)),
											)
										}
									>
										<span {...stylex.props(styles.tile, styles[item.tone])}>{item.icon}</span>
										<span {...stylex.props(styles.text)}>
											<strong {...stylex.props(styles.itemTitle, !item.read && styles.itemTitleUnread)}>
												{item.title}
											</strong>
											<span {...stylex.props(styles.itemDescription)}>{item.description}</span>
										</span>
										<span {...stylex.props(styles.meta)}>
											<span {...stylex.props(styles.time)}>{item.time}</span>
											<i {...stylex.props(styles.dot, item.read && styles.dotRead)} />
										</span>
									</div>
								))}
							</div>
						</section>
					);
				})}
			</div>
		</>
	);
}
