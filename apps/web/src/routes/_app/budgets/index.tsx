import { Button } from "@expensetracker/ui";
import { createFileRoute } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { Gauge, Plus } from "lucide-react";
import { useState } from "react";
import { BudgetBar } from "../../../components/budget-bar";
import { EditLimitsDialog } from "../../../components/edit-limits-dialog";
import { MonthForecastCard } from "../../../components/month-forecast-card";
import { NewBudgetDialog } from "../../../components/new-budget-dialog";
import { OverLimitBanner } from "../../../components/over-limit-banner";
import { PeriodPicker } from "../../../components/period-picker";
import { categories, categoryDot } from "../../../categories";
import { type DateRange, type Period, periodRange } from "../../../utils/date-ranges";
import { page, tag } from "../../../ui-styles";
import { color, font, radius, size, space } from "../../../tokens.stylex";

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
	monthCard: { display: "flex", flexDirection: "column", justifyContent: "space-between" },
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
	meter: { height: 28, marginTop: space.xl },
	meterFill: { backgroundColor: color.accent },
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
	dot: { borderRadius: radius.full, height: 8, width: 8 },
	limitsHeader: {
		alignItems: "center",
		display: "flex",
		gap: space.md,
		justifyContent: "space-between",
		marginBlock: space.xl,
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
	bar: { height: 18, marginBlock: space.xs },
	barOver: { backgroundColor: color.negative },
	limitFoot: { fontSize: font.sizeSm, fontVariantNumeric: "tabular-nums" },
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
const dailySpend = [
	23000, 4800, 29000, 7700, 20000, 25000, 16800, 8000, 8500, 15000, 13500, 185500, 9200, 24000, 38500,
];
const bills: Record<number, number> = { 3: 22000, 6: 25000, 12: 180000, 28: 4500 };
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
	const [editFirst, setEditFirst] = useState<string>();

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
	const paceGap = Math.round(Math.abs(spent - (budget * monthDay) / monthDays) / 100) * 100;

	return (
		<>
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
			<div {...stylex.props(page.root)}>
				<NewBudgetDialog
					open={newOpen}
					onOpenChange={setNewOpen}
					onCreate={(category, limit) => setLimits((previous) => ({ ...previous, [category]: limit }))}
				/>
				<EditLimitsDialog
					open={editOpen}
					onOpenChange={setEditOpen}
					rows={rows}
					focusOn={editFirst}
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
							<OverLimitBanner
								category={over.label}
								overBy={over.spent - over.limit}
								unassigned={unassigned}
								onRaise={() => {
									setEditFirst(over.label);
									setEditOpen(true);
								}}
							/>
						)}

						<section {...stylex.props(styles.top)}>
							<article {...stylex.props(styles.card, styles.monthCard)}>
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
								<BudgetBar
									label="Spent so far"
									percent={usedPercent}
									note={`${naira.format(paceGap)} ${ahead ? "ahead of" : "behind"} pace`}
									noteSx={ahead && styles.statWarning}
									fillSx={styles.meterFill}
									sx={styles.meter}
								/>
								<div {...stylex.props(styles.stats)}>
									<div {...stylex.props(styles.stat)}>
										<span {...stylex.props(styles.statLabel)}>Left to spend</span>
										<strong {...stylex.props(styles.statValue)}>{naira.format(left)}</strong>
									</div>
									<div {...stylex.props(styles.stat)}>
										<span {...stylex.props(styles.statLabel)}>Safe to spend a day</span>
										<strong {...stylex.props(styles.statValue)}>{naira.format(Math.round(left / daysLeft))}</strong>
									</div>
									<div {...stylex.props(styles.stat)}>
										<span {...stylex.props(styles.statLabel)}>Spent a day so far</span>
										<strong {...stylex.props(styles.statValue, ahead && styles.statWarning)}>
											{naira.format(Math.round(spent / monthDay))}
										</strong>
									</div>
								</div>
							</article>

							<MonthForecastCard
								month="August"
								shortMonth="Aug"
								daysInMonth={monthDays}
								budget={budget}
								dailySpend={dailySpend}
								bills={bills}
							/>
						</section>

						<div {...stylex.props(styles.limitsHeader)}>
							<h2 {...stylex.props(styles.cardTitle)}>Category limits</h2>
							<Button
								variant="secondary"
								size="sm"
								type="button"
								onClick={() => {
									setEditFirst(undefined);
									setEditOpen(true);
								}}
							>
								Edit limits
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
										<BudgetBar
											label={row.label}
											percent={percent}
											note={
												isOver
													? "Nothing left to spend"
													: `${naira.format(Math.floor((row.limit - row.spent) / daysLeft))} a day until Aug ${monthDays}`
											}
											fillSx={isOver ? styles.barOver : row.dot}
											sx={styles.bar}
										/>
										<span
											{...stylex.props(
												styles.limitFoot,
												isOver ? styles.footOver : isNear ? styles.footNear : styles.footMuted,
											)}
										>
											{isOver
												? `Over by ${naira.format(row.spent - row.limit)}`
												: isNear
													? `Near limit · ${naira.format(row.limit - row.spent)} left`
													: `${naira.format(row.limit - row.spent)} left`}
										</span>
									</div>
								);
							})}
						</section>
					</>
				)}
			</div>
		</>
	);
}
