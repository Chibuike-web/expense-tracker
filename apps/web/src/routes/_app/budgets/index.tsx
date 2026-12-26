import { Button } from "@expensetracker/ui";
import { createFileRoute } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { Gauge, Pencil, Plus, TriangleAlert } from "lucide-react";
import { useState } from "react";
import { EditLimitsDialog } from "../../../components/edit-limits-dialog";
import { NewBudgetDialog } from "../../../components/new-budget-dialog";
import { PeriodPicker } from "../../../components/period-picker";
import { categories, categoryDot } from "../../../categories";
import { type DateRange, type Period, periodRange } from "../../../utils/date-ranges";
import { page, tag } from "../../../ui-styles";
import { color, font, radius, size, space } from "../../../tokens.stylex";

const styles = stylex.create({
	header: {
		alignItems: "center",
		columnGap: space.xl,
		display: "flex",
		flexWrap: "wrap",
		justifyContent: "space-between",
		marginBottom: space.lg,
		minHeight: size.controlLg,
		rowGap: space.xs,
	},
	title: {
		color: color.ink,
		fontSize: font.sizeHeading,
		fontWeight: font.weightSemibold,
		lineHeight: font.leadingTight,
	},
	actions: {
		alignItems: { default: "center", "@container (max-width: 560px)": "stretch" },
		display: "flex",
		flexDirection: { default: "row", "@container (max-width: 560px)": "column" },
		gap: space.xs,
		maxWidth: "100%",
		width: { default: "max-content", "@container (max-width: 560px)": "100%" },
	},
	alert: {
		alignItems: "center",
		backgroundColor: color.warningSoft,
		borderColor: color.warningBorder,
		borderRadius: radius.lg,
		borderStyle: "solid",
		borderWidth: 1,
		columnGap: space.md,
		display: "grid",
		gridTemplateColumns: { default: "auto 1fr auto", "@media (max-width: 560px)": "auto 1fr" },
		marginBottom: space.md,
		paddingBlock: space.sm,
		paddingInline: space.md,
		rowGap: space.sm,
	},
	alertIcon: { color: color.warning, display: "inline-flex" },
	alertText: { display: "flex", flexDirection: "column", gap: space.xxxs },
	alertTitle: { color: color.ink, fontWeight: font.weightMedium },
	alertCopy: { color: color.inkSoft, fontSize: font.sizeSm },
	alertAction: { gridColumn: { default: "auto", "@media (max-width: 560px)": "2" }, justifySelf: "start" },
	top: {
		display: "grid",
		gap: space.md,
		gridTemplateColumns: {
			default: "minmax(0, 1fr) 340px",
			"@media (max-width: 1020px)": "1fr",
		},
	},
	card: {
		borderColor: color.line,
		borderRadius: radius.lg,
		borderStyle: "solid",
		borderWidth: 1,
		padding: space.lg,
	},
	cardHeader: { alignItems: "flex-start", display: "flex", gap: space.md, justifyContent: "space-between" },
	cardTitle: { color: color.ink, fontSize: font.sizeBase, fontWeight: font.weightSemibold },
	cardSubtitle: { color: color.inkFaint, fontSize: font.sizeSm, marginTop: space.xxs },
	total: {
		color: color.ink,
		display: { default: "inline", "@media (max-width: 560px)": "block" },
		fontSize: font.sizeXl,
		fontVariantNumeric: "tabular-nums",
		fontWeight: font.weightSemibold,
	},
	meter: { marginTop: { default: space.xl, "@media (max-width: 560px)": space.xxxl }, position: "relative" },
	meterTrack: {
		backgroundColor: color.surfaceMuted,
		borderRadius: radius.full,
		height: 28,
		overflow: "hidden",
	},
	meterFill: { backgroundColor: color.accent, borderRadius: radius.full, height: "100%" },
	marker: {
		borderLeftColor: color.ink,
		borderLeftStyle: "dashed",
		borderLeftWidth: 1,
		bottom: 0,
		position: "absolute",
		top: -14,
	},
	markerLabel: {
		backgroundColor: color.ink,
		borderRadius: radius.sm,
		color: color.surface,
		fontSize: font.sizeSm,
		fontWeight: font.weightSemibold,
		left: 0,
		paddingBlock: 2,
		paddingInline: space.xs,
		position: "absolute",
		top: -24,
		transform: "translateX(-50%)",
		whiteSpace: "nowrap",
	},
	meterFoot: {
		color: color.inkFaint,
		display: "flex",
		fontSize: font.sizeSm,
		justifyContent: "space-between",
		marginTop: space.xs,
	},
	used: { color: color.accentText, fontWeight: font.weightMedium },
	stats: {
		borderTopColor: color.line,
		borderTopStyle: "solid",
		borderTopWidth: 1,
		display: "grid",
		gap: { default: space.md, "@media (max-width: 560px)": space.sm },
		gridTemplateColumns: { default: "repeat(3, 1fr)", "@media (max-width: 560px)": "1fr" },
		marginTop: space.lg,
		paddingTop: space.lg,
	},
	stat: {
		alignItems: { default: "flex-start", "@media (max-width: 560px)": "baseline" },
		display: "flex",
		flexDirection: { default: "column", "@media (max-width: 560px)": "row" },
		gap: space.xs,
		justifyContent: "space-between",
	},
	statLabel: { color: color.inkFaint, fontSize: font.sizeSm },
	statValue: {
		color: color.ink,
		fontSize: font.sizeBase,
		fontVariantNumeric: "tabular-nums",
		fontWeight: font.weightSemibold,
	},
	statWarning: { color: color.warning },
	split: { display: "flex", gap: 4, height: 28, marginTop: space.md },
	splitPart: { borderRadius: radius.sm },
	splitFree: { backgroundColor: color.surfaceMuted },
	legend: { display: "flex", flexDirection: "column", gap: space.sm, marginTop: space.lg },
	legendRow: { alignItems: "center", display: "grid", gap: space.xs, gridTemplateColumns: "10px 1fr auto 40px" },
	dot: { borderRadius: radius.full, height: 8, width: 8 },
	legendLabel: { color: color.inkSoft },
	legendAmount: {
		color: color.ink,
		fontVariantNumeric: "tabular-nums",
		fontWeight: font.weightSemibold,
		textAlign: "right",
	},
	legendPercent: {
		color: color.inkFaint,
		fontSize: font.sizeSm,
		fontVariantNumeric: "tabular-nums",
		textAlign: "right",
	},
	limitsHeader: {
		alignItems: "flex-end",
		display: "flex",
		gap: space.md,
		justifyContent: "space-between",
		marginBlock: `${space.xl} ${space.md}`,
	},
	limits: {
		columnGap: space.xl,
		display: "grid",
		gridTemplateColumns: { default: "repeat(2, minmax(0, 1fr))", "@media (max-width: 920px)": "1fr" },
		rowGap: space.lg,
	},
	limit: { minWidth: 0 },
	limitHead: { alignItems: "baseline", display: "flex", gap: space.sm, justifyContent: "space-between" },
	limitName: { alignItems: "center", color: color.inkSoft, display: "inline-flex", gap: space.xs },
	limitAmount: {
		color: color.ink,
		fontVariantNumeric: "tabular-nums",
		fontWeight: font.weightSemibold,
	},
	limitOf: { color: color.inkFaint, fontSize: font.sizeSm, fontWeight: font.weightRegular },
	bar: {
		backgroundColor: color.surfaceMuted,
		borderRadius: radius.full,
		height: 18,
		marginBlock: space.xs,
		overflow: "hidden",
	},
	barFill: { borderRadius: radius.full, height: "100%" },
	barOver: { backgroundColor: color.negative },
	limitFoot: {
		display: "flex",
		fontSize: font.sizeSm,
		fontVariantNumeric: "tabular-nums",
		justifyContent: "space-between",
	},
	footMuted: { color: color.inkFaint },
	footOver: { color: color.negative },
	footNear: { color: color.warning },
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
	emptyCopy: { color: color.inkFaint, maxWidth: 420 },
});

const budget = 650000;
const spentByCategory: Record<string, number> = {
	Housing: 180000,
	Food: 96000,
	Transport: 65000,
	Utilities: 47500,
	Lifestyle: 40000,
};
const monthDay = 15;
const monthDays = 31;

const naira = new Intl.NumberFormat("en-NG", {
	style: "currency",
	currency: "NGN",
	maximumFractionDigits: 0,
});

type Selection = { period: Period | "custom"; range: DateRange };

export const Route = createFileRoute("/_app/budgets/")({
	component: BudgetsPage,
});

function BudgetsPage() {
	const [selection, setSelection] = useState<Selection>({
		period: "this-month",
		range: periodRange("this-month"),
	});
	const [limits, setLimits] = useState<Record<string, number>>({
		Housing: 200000,
		Food: 120000,
		Transport: 60000,
		Utilities: 60000,
		Lifestyle: 50000,
	});
	const [newOpen, setNewOpen] = useState(false);
	const [editOpen, setEditOpen] = useState(false);

	const rows = categories
		.filter((category) => limits[category.label] !== undefined)
		.map((category) => ({
			label: category.label,
			dot: category.dot,
			limit: limits[category.label],
			spent: spentByCategory[category.label] ?? 0,
		}));
	const byUse = [...rows].sort((a, b) => b.spent / b.limit - a.spent / a.limit);
	const over = byUse.find((row) => row.spent > row.limit);

	const spent = Object.values(spentByCategory).reduce((sum, value) => sum + value, 0);
	const assigned = rows.reduce((sum, row) => sum + row.limit, 0);
	const unassigned = Math.max(budget - assigned, 0);
	const usedPercent = Math.round((spent / budget) * 100);
	const monthPercent = Math.round((monthDay / monthDays) * 100);
	const daysLeft = monthDays - monthDay;
	const left = budget - spent;
	const ahead = usedPercent > monthPercent;

	return (
		<div {...stylex.props(page.root)}>
			<header {...stylex.props(styles.header)}>
				<h1 {...stylex.props(styles.title)}>Budgets</h1>
				<div {...stylex.props(styles.actions)}>
					<PeriodPicker
						value={selection.period}
						range={selection.range}
						onPeriodChange={(period) => setSelection({ period, range: periodRange(period) })}
						onRangeApply={(range) => setSelection({ period: "custom", range })}
					/>
					<Button size="sm" type="button" onClick={() => setNewOpen(true)}>
						<Plus size={16} /> New budget
					</Button>
				</div>
			</header>

			<NewBudgetDialog
				open={newOpen}
				onOpenChange={setNewOpen}
				onCreate={(category, limit) => setLimits((previous) => ({ ...previous, [category]: limit }))}
			/>
			<EditLimitsDialog
				open={editOpen}
				onOpenChange={setEditOpen}
				rows={rows}
				budget={budget}
				onSave={(next) => setLimits((previous) => ({ ...previous, ...next }))}
			/>

			{rows.length === 0 ? (
				<section {...stylex.props(styles.empty)}>
					<span {...stylex.props(styles.emptyIcon)}>
						<Gauge size={18} />
					</span>
					<strong {...stylex.props(styles.emptyTitle)}>No budgets yet</strong>
					<p {...stylex.props(styles.emptyCopy)}>
						Set a monthly limit for a category to track how much room you have left.
					</p>
					<Button size="sm" type="button" onClick={() => setNewOpen(true)}>
						<Plus size={16} /> New budget
					</Button>
				</section>
			) : (
				<>
					{over && (
						<div {...stylex.props(styles.alert)} role="alert">
							<span {...stylex.props(styles.alertIcon)}>
								<TriangleAlert size={18} />
							</span>
							<div {...stylex.props(styles.alertText)}>
								<strong {...stylex.props(styles.alertTitle)}>
									{over.label} is {naira.format(over.spent - over.limit)} over its limit
								</strong>
								<span {...stylex.props(styles.alertCopy)}>
									{naira.format(over.spent)} spent against {naira.format(over.limit)}, with {daysLeft} days
									of August still to go.
								</span>
							</div>
							<Button variant="secondary" size="sm" sx={styles.alertAction} type="button" onClick={() => setEditOpen(true)}>
								Raise limit
							</Button>
						</div>
					)}

					<section {...stylex.props(styles.top)}>
						<article {...stylex.props(styles.card)}>
							<div {...stylex.props(styles.cardHeader)}>
								<div>
									<h2 {...stylex.props(styles.cardTitle)}>Monthly budget</h2>
									<p {...stylex.props(styles.cardSubtitle)}>
										<strong {...stylex.props(styles.total)}>{naira.format(spent)}</strong> of{" "}
										{naira.format(budget)} spent
									</p>
								</div>
								{ahead && (
									<span {...stylex.props(tag.base, tag.pill, tag.warning)}>
										<Gauge size={13} /> Ahead of pace
									</span>
								)}
							</div>
							<div {...stylex.props(styles.meter)}>
								<div {...stylex.props(styles.meterTrack)}>
									<div {...stylex.props(styles.meterFill)} style={{ width: `${usedPercent}%` }} />
								</div>
								<div {...stylex.props(styles.marker)} style={{ left: `${monthPercent}%` }}>
									<span {...stylex.props(styles.markerLabel)}>Today · Aug {monthDay}</span>
								</div>
							</div>
							<div {...stylex.props(styles.meterFoot)}>
								<span>
									<span {...stylex.props(styles.used)}>{usedPercent}% used</span> · {monthPercent}% of the
									month gone
								</span>
								<span>{naira.format(budget)}</span>
							</div>
							<div {...stylex.props(styles.stats)}>
								<div {...stylex.props(styles.stat)}>
									<span {...stylex.props(styles.statLabel)}>Left to spend</span>
									<strong {...stylex.props(styles.statValue)}>{naira.format(left)}</strong>
								</div>
								<div {...stylex.props(styles.stat)}>
									<span {...stylex.props(styles.statLabel)}>Safe to spend a day</span>
									<strong {...stylex.props(styles.statValue)}>
										{naira.format(Math.round(left / daysLeft))} · {daysLeft} days
									</strong>
								</div>
								<div {...stylex.props(styles.stat)}>
									<span {...stylex.props(styles.statLabel)}>Spent a day so far</span>
									<strong {...stylex.props(styles.statValue, ahead && styles.statWarning)}>
										{naira.format(Math.round(spent / monthDay))}
									</strong>
								</div>
							</div>
						</article>

						<article {...stylex.props(styles.card)}>
							<h2 {...stylex.props(styles.cardTitle)}>How it's split</h2>
							<p {...stylex.props(styles.cardSubtitle)}>Limits set for each category</p>
							<div {...stylex.props(styles.split)} aria-hidden="true">
								{rows.map((row) => (
									<i {...stylex.props(styles.splitPart, row.dot)} key={row.label} style={{ flex: row.limit }} />
								))}
								<i {...stylex.props(styles.splitPart, styles.splitFree)} style={{ flex: unassigned }} />
							</div>
							<div {...stylex.props(styles.legend)}>
								{rows.map((row) => (
									<div {...stylex.props(styles.legendRow)} key={row.label}>
										<span {...stylex.props(styles.dot, row.dot)} />
										<span {...stylex.props(styles.legendLabel)}>{row.label}</span>
										<strong {...stylex.props(styles.legendAmount)}>{naira.format(row.limit)}</strong>
										<span {...stylex.props(styles.legendPercent)}>{Math.round((row.limit / budget) * 100)}%</span>
									</div>
								))}
								<div {...stylex.props(styles.legendRow)}>
									<span {...stylex.props(styles.dot, styles.splitFree)} />
									<span {...stylex.props(styles.legendLabel)}>Not assigned</span>
									<strong {...stylex.props(styles.legendAmount)}>{naira.format(unassigned)}</strong>
									<span {...stylex.props(styles.legendPercent)}>{Math.round((unassigned / budget) * 100)}%</span>
								</div>
							</div>
						</article>
					</section>

					<div {...stylex.props(styles.limitsHeader)}>
						<div>
							<h2 {...stylex.props(styles.cardTitle)}>Category limits</h2>
							<p {...stylex.props(styles.cardSubtitle)}>{rows.length} categories · resets on Sep 1</p>
						</div>
						<Button variant="secondary" size="sm" type="button" onClick={() => setEditOpen(true)}>
							<Pencil size={16} /> Edit limits
						</Button>
					</div>

					<section {...stylex.props(styles.limits)}>
						{byUse.map((row) => {
							const percent = Math.round((row.spent / row.limit) * 100);
							const isOver = row.spent > row.limit;
							const isNear = !isOver && percent >= 90;

							return (
								<div {...stylex.props(styles.limit)} key={row.label}>
									<div {...stylex.props(styles.limitHead)}>
										<span {...stylex.props(styles.limitName)}>
											<span {...stylex.props(styles.dot, isOver ? styles.barOver : row.dot)} />
											{row.label}
										</span>
										<strong {...stylex.props(styles.limitAmount)}>
											{naira.format(row.spent)}{" "}
											<span {...stylex.props(styles.limitOf)}>of {naira.format(row.limit)}</span>
										</strong>
									</div>
									<div {...stylex.props(styles.bar)}>
										<div
											{...stylex.props(styles.barFill, isOver ? styles.barOver : row.dot)}
											style={{ width: `${Math.min(percent, 100)}%` }}
										/>
									</div>
									<div {...stylex.props(styles.limitFoot)}>
										<span {...stylex.props(isOver ? styles.footOver : isNear ? styles.footNear : styles.footMuted)}>
											{isOver
												? `Over by ${naira.format(row.spent - row.limit)}`
												: isNear
													? `Near limit · ${naira.format(row.limit - row.spent)} left`
													: `${naira.format(row.limit - row.spent)} left`}
										</span>
										<span {...stylex.props(styles.footMuted)}>{percent}%</span>
									</div>
								</div>
							);
						})}
					</section>
				</>
			)}
		</div>
	);
}
