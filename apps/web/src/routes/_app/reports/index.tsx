import { Button, Tab, Tabs, Tooltip, TooltipProvider, TooltipTrigger } from "@expensetracker/ui";
import { createFileRoute } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { Download } from "lucide-react";
import { useState, useTransition } from "react";
import { EmptyState } from "../../../components/empty-state";
import { MonthHoverCard, type MonthReason } from "../../../components/month-hover-card";
import { PeriodPicker } from "../../../components/period-picker";
import { ProgressBar } from "../../../components/progress-bar";
import { categoryDot } from "../../../categories";
import { expenses } from "../../../expenses";
import { useMeasure } from "../../../hooks/use-measure";
import { type DateRange, type Period, periodRange } from "../../../utils/date-ranges";
import { page, table } from "../../../ui-styles";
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
	columns: {
		display: "grid",
		gap: space.md,
		gridTemplateColumns: {
			default: "minmax(0, 1fr) 340px",
			"@container (max-width: 880px)": "1fr",
		},
	},
	card: {
		borderColor: color.line,
		borderRadius: radius.lg,
		borderStyle: "solid",
		borderWidth: 1,
		padding: space.lg,
	},
	chartCard: { display: "flex", flexDirection: "column" },
	cardHeader: { alignItems: "center", display: "flex", flexWrap: "wrap", gap: space.md, justifyContent: "space-between" },
	cardTitle: { color: color.ink, fontSize: font.sizeBase, fontWeight: font.weightSemibold },
	cardSubtitle: { color: color.inkFaint, fontSize: font.sizeSm, marginTop: space.xxs },
	chartFrame: { flex: 1, marginTop: space.md, minHeight: 236, position: "relative" },
	chart: { inset: 0, overflow: "visible", position: "absolute", width: "100%" },
	pending: { opacity: 0.6, transition: `opacity ${motion.fast}` },
	baseline: { stroke: color.line },
	grid: { stroke: color.lineSoft },
	axis: { fill: color.inkSoft, fontSize: font.sizeBase },
	monthLabel: { fill: color.inkSoft, fontSize: font.sizeBase },
	monthNow: { fill: color.accentInk, fontSize: font.sizeBase, fontWeight: 600 },
	barSpent: { fill: color.accent },
	barOver: { fill: color.negative },
	hatch: { stroke: color.surface, strokeWidth: 2 },
	purple: { fill: color.tagPurple },
	green: { fill: color.tagGreen },
	amber: { fill: color.tagAmber },
	blue: { fill: color.tagBlue },
	pink: { fill: color.tagPink },
	monthSlot: { bottom: 0, position: "absolute", top: 0 },
	monthTrigger: {
		backgroundColor: "transparent",
		borderRadius: radius.sm,
		borderWidth: 0,
		boxShadow: { default: "none", ":focus-visible": shadow.focusRing },
		height: "100%",
		outline: "none",
		padding: 0,
		width: "100%",
	},
	monthOpen: { backgroundColor: `color-mix(in oklch, ${color.ink} 6%, transparent)` },
	keys: {
		color: color.inkSoft,
		display: "flex",
		flexWrap: "wrap",
		gap: space.md,
		marginTop: space.md,
	},
	key: { alignItems: "center", display: "inline-flex", gap: space.xxs },
	keyDot: { borderRadius: 2, height: 8, width: 8 },
	keySpent: { backgroundColor: color.accent },
	keyOver: { backgroundColor: color.negative },
	ranks: { display: "flex", flexDirection: "column", gap: space.sm, marginTop: space.md },
	rank: {
		alignItems: "center",
		columnGap: space.sm,
		display: "grid",
		fontVariantNumeric: "tabular-nums",
		gridTemplateColumns: "1fr auto 56px",
		rowGap: 6,
	},
	rankBar: { gridColumn: "1 / -1" },
	rankLabel: { alignItems: "center", display: "inline-flex", gap: space.xs },
	rankAmount: { color: color.ink, fontWeight: font.weightSemibold },
	rankDelta: { fontSize: font.sizeSm, textAlign: "right" },
	up: { color: color.negative },
	down: { color: color.positive },
	flat: { color: color.inkFaint },
	insight: {
		borderTopColor: color.lineSoft,
		borderTopStyle: "solid",
		borderTopWidth: 1,
		color: color.inkSoft,
		fontSize: font.sizeSm,
		lineHeight: font.leadingNormal,
		marginTop: space.md,
		paddingTop: space.md,
	},
	insightStrong: { color: color.ink, fontWeight: font.weightSemibold },
	months: { marginTop: space.xl },
	ledger: { fontVariantNumeric: "tabular-nums", marginTop: space.sm },
	ledgerInner: { minWidth: { default: 680, "@media (max-width: 720px)": 0 } },
	row: {
		alignItems: "center",
		columnGap: { default: space.xl, "@media (max-width: 720px)": space.sm },
		display: "grid",
		gridTemplateColumns: {
			default: "120px minmax(0, 1fr) 176px 120px",
			"@media (max-width: 720px)": "minmax(0, 1fr) max-content",
		},
		paddingInline: { default: space.md, "@media (max-width: 720px)": space.sm },
	},
	wideOnly: { display: { default: "inline", "@media (max-width: 720px)": "none" } },
	line: { paddingBlock: { default: 0, "@media (max-width: 720px)": space.sm }, rowGap: space.xxs },
	right: { textAlign: "right" },
	monthName: { color: color.ink, fontWeight: font.weightMedium },
	budgetBar: { gridRow: { default: "auto", "@media (max-width: 720px)": "2" } },
	spent: { color: color.ink, fontWeight: font.weightSemibold },
	difference: { color: color.inkSoft },
	budget: { color: color.inkFaint, fontWeight: font.weightRegular },
});

type MonthData = {
	label: string;
	long: string;
	total: number;
	budget: number;
	parts: { housing: number; food: number; transport: number; utilities: number; lifestyle: number };
	reasonLabel: string;
	now?: boolean;
};

const months: MonthData[] = [
	{ label: "Mar", long: "March", total: 548600, budget: 500000, parts: { housing: 180000, food: 90500, transport: 76300, utilities: 51700, lifestyle: 150100 }, reasonLabel: "Compared with February" },
	{ label: "Apr", long: "April", total: 392400, budget: 500000, parts: { housing: 180000, food: 74400, transport: 61900, utilities: 46200, lifestyle: 29900 }, reasonLabel: "Compared with March" },
	{ label: "May", long: "May", total: 371800, budget: 500000, parts: { housing: 180000, food: 66400, transport: 56300, utilities: 44100, lifestyle: 25000 }, reasonLabel: "Compared with April" },
	{ label: "Jun", long: "June", total: 405300, budget: 500000, parts: { housing: 180000, food: 84000, transport: 52600, utilities: 53600, lifestyle: 35100 }, reasonLabel: "Compared with May" },
	{ label: "Jul", long: "July", total: 467800, budget: 500000, parts: { housing: 180000, food: 140700, transport: 73900, utilities: 47400, lifestyle: 25800 }, reasonLabel: "Compared with June" },
	{ label: "Aug", long: "August (so far)", total: 428500, budget: 650000, parts: { housing: 180000, food: 96000, transport: 65000, utilities: 47500, lifestyle: 40000 }, reasonLabel: "To stay on budget until 31st Aug", now: true },
];

const partOrder = ["housing", "food", "transport", "utilities", "lifestyle"] as const;
const partFill = {
	housing: styles.purple,
	food: styles.green,
	transport: styles.amber,
	utilities: styles.blue,
	lifestyle: styles.pink,
};
const partName = {
	housing: "Housing",
	food: "Food",
	transport: "Transport",
	utilities: "Utilities",
	lifestyle: "Lifestyle",
};

const topCategories = [
	{ label: "Housing", amount: 1080000, delta: "0%", trend: "flat", dot: categoryDot.purple },
	{ label: "Food", amount: 552000, delta: "+12%", trend: "up", dot: categoryDot.green },
	{ label: "Transport", amount: 386000, delta: "−4%", trend: "down", dot: categoryDot.amber },
	{ label: "Lifestyle", amount: 305900, delta: "+9%", trend: "up", dot: categoryDot.pink },
	{ label: "Utilities", amount: 290500, delta: "+3%", trend: "up", dot: categoryDot.blue },
] as const;

const naira = new Intl.NumberFormat("en-NG", {
	style: "currency",
	currency: "NGN",
	maximumFractionDigits: 0,
});

function biggestChanges(month: MonthData): MonthReason[] {
	const previous = months[months.indexOf(month) - 1];
	if (!previous) return [{ name: "Lifestyle", amount: "+₦31,000", dot: categoryDot.pink }];

	return partOrder
		.map((part) => ({ part, change: month.parts[part] - previous.parts[part] }))
		.sort((a, b) => Math.abs(b.change) - Math.abs(a.change))
		.slice(0, 2)
		.map(({ part, change }) => ({
			name: partName[part],
			amount: `${change > 0 ? "+" : "−"}${naira.format(Math.abs(change))}`,
			dot: categoryDot[categoryKey[part]],
		}));
}

type Selection = { period: Period | "custom"; range: DateRange };

export const Route = createFileRoute("/_app/reports/")({
	component: ReportsPage,
});

function ReportsPage() {
	const [selection, setSelection] = useState<Selection>({
		period: "this-month",
		range: periodRange("this-month"),
	});
	const [view, setView] = useState<"total" | "category">("total");
	const [openMonth, setOpenMonth] = useState<string | null>(null);
	const [isPending, startView] = useTransition();
	const [chartRef, chart] = useMeasure<HTMLDivElement>();

	const chartHeight = chart.height - 26;
	const chartScale = (chartHeight - 20) / 550000;
	const amountY = (value: number) => chartHeight - value * chartScale;
	const slot = (chart.width - 52) / months.length;
	const barWidth = Math.min(slot * 0.6, 56);

	function changeOpenMonth(month: string, open: boolean) {
		if (open) setOpenMonth(month);
		else setOpenMonth((current) => (current === month ? null : current));
	}

	if (expenses.length === 0) {
		return (
			<>
				<header {...stylex.props(styles.header)}>
					<h1 {...stylex.props(styles.title)}>Reports</h1>
				</header>
				<div {...stylex.props(page.root, page.fill)}>
					<EmptyState
						illustration="chart"
						title="Reports are coming soon"
						copy="Once you have a few months of expenses, trends and breakdowns will show up here."
					/>
				</div>
			</>
		);
	}

	return (
		<>
			<header {...stylex.props(styles.header)}>
				<h1 {...stylex.props(styles.title)}>Reports</h1>
				<div {...stylex.props(styles.actions)}>
					<PeriodPicker
						value={selection.period}
						range={selection.range}
						onPeriodChange={(period) => startView(() => setSelection({ period, range: periodRange(period) }))}
						onRangeApply={(range) => startView(() => setSelection({ period: "custom", range }))}
					/>
					<Button variant="tertiary" size="sm" type="button">
						<Download size={16} /> Export
					</Button>
				</div>
			</header>
			<div {...stylex.props(page.root)}>
				<section {...stylex.props(styles.columns)}>
					<article {...stylex.props(styles.card, styles.chartCard)}>
						<div {...stylex.props(styles.cardHeader)}>
							<h2 {...stylex.props(styles.cardTitle)}>Monthly spending</h2>
							<Tabs aria-label="Chart view" value={view} onValueChange={(next) => startView(() => setView(next))}>
								<Tab value="total">Total</Tab>
								<Tab value="category">By category</Tab>
							</Tabs>
						</div>

						<div {...stylex.props(styles.chartFrame)} ref={chartRef}>
							{chart.width > 0 && (
								<svg
									{...stylex.props(styles.chart, isPending && styles.pending)}
									height={chart.height}
									role="img"
									aria-label="Spending per month"
								>
									<defs>
										<pattern id="report-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
											<line {...stylex.props(styles.hatch)} x1="0" y1="0" x2="0" y2="5" />
										</pattern>
									</defs>
									<line {...stylex.props(styles.baseline)} x1="52" x2={chart.width} y1={chartHeight} y2={chartHeight} />
									<line {...stylex.props(styles.grid)} x1="52" x2={chart.width} y1={amountY(250000)} y2={amountY(250000)} />
									<text {...stylex.props(styles.axis)} x="0" y={amountY(250000) + 5}>
										₦250k
									</text>
									<line {...stylex.props(styles.grid)} x1="52" x2={chart.width} y1={amountY(500000)} y2={amountY(500000)} />
									<text {...stylex.props(styles.axis)} x="0" y={amountY(500000) + 5}>
										₦500k
									</text>

									{months.map((month, index) => {
										const x = 52 + index * slot + (slot - barWidth) / 2;
										const over = month.total > month.budget;
										const overHeight = over ? (month.total - month.budget) * chartScale : 0;

										if (view === "category") {
											let top = chartHeight;
											return (
												<g key={month.label}>
													{partOrder.map((part) => {
														const height = month.parts[part] * chartScale;
														top -= height;
														return (
															<rect {...stylex.props(partFill[part])} key={part} x={x} y={top} width={barWidth} height={height} rx="3" />
														);
													})}
													{month.now && (
														<rect fill="url(#report-hatch)" x={x} y={top} width={barWidth} height={chartHeight - top} rx="3" />
													)}
												</g>
											);
										}

										const height = month.total * chartScale - overHeight;
										return (
											<g key={month.label}>
												{over && (
													<rect
														{...stylex.props(styles.barOver)}
														x={x}
														y={chartHeight - height - overHeight}
														width={barWidth}
														height={overHeight}
														rx="3"
													/>
												)}
												<rect {...stylex.props(styles.barSpent)} x={x} y={chartHeight - height} width={barWidth} height={height} rx="3" />
												{month.now && (
													<rect fill="url(#report-hatch)" x={x} y={chartHeight - height} width={barWidth} height={height} />
												)}
											</g>
										);
									})}

									{months.map((month, index) => (
										<text
											{...stylex.props(month.now ? styles.monthNow : styles.monthLabel)}
											key={month.label}
											x={52 + index * slot + slot / 2}
											y={chart.height - 4}
											textAnchor="middle"
										>
											{month.now && slot > 72 ? `${month.label} so far` : month.label}
										</text>
									))}
								</svg>
							)}
							<TooltipProvider delay={0}>
								{months.map((month, index) => {
									const isOver = month.total > month.budget;
									const total = naira.format(month.total);
									const difference = naira.format(Math.abs(month.budget - month.total));
									let verdict = isOver ? "over budget" : "under budget";
									if (month.now) verdict = "left to spend";
									let reasons = biggestChanges(month);
									if (month.now) reasons = [{ name: "Per day", amount: "₦13,800" }];
									if (view === "category") {
										reasons = partOrder.map((part) => ({
											name: partName[part],
											amount: naira.format(month.parts[part]),
											dot: categoryDot[categoryKey[part]],
										}));
									}
									const reasonLabel = view === "total" ? month.reasonLabel : undefined;
									const spokenReasons = reasons.map((reason) => `${reason.name} ${reason.amount}`).join(", ");

									return (
										<Tooltip
											key={month.label}
											open={openMonth === month.label}
											onOpenChange={(open) => changeOpenMonth(month.label, open)}
											disableHoverablePopup
										>
											<div {...stylex.props(styles.monthSlot)} style={{ left: 52 + index * slot, width: slot }}>
												<TooltipTrigger
													sx={[styles.monthTrigger, openMonth === month.label && styles.monthOpen]}
													closeOnClick={false}
													onClick={() => setOpenMonth(month.label)}
													aria-label={`${month.long}, ${total}, ${difference} ${verdict}. ${spokenReasons}`}
												/>
											</div>
											<MonthHoverCard
												month={month.long}
												total={total}
												difference={difference}
												verdict={verdict}
												isOver={isOver}
												reasonLabel={reasonLabel}
												reasons={reasons}
												side={index < months.length / 2 ? "right" : "left"}
											/>
										</Tooltip>
									);
								})}
							</TooltipProvider>
						</div>

						<div {...stylex.props(styles.keys)}>
							{view === "total" ? (
								<>
									<span {...stylex.props(styles.key)}>
										<i {...stylex.props(styles.keyDot, styles.keySpent)} /> Spent
									</span>
									<span {...stylex.props(styles.key)}>
										<i {...stylex.props(styles.keyDot, styles.keyOver)} /> Over budget
									</span>
								</>
							) : (
								partOrder.map((part) => (
									<span {...stylex.props(styles.key)} key={part}>
										<i {...stylex.props(styles.keyDot, categoryDot[categoryKey[part]])} /> {partName[part]}
									</span>
								))
							)}
						</div>
					</article>

					<article {...stylex.props(styles.card)}>
						<h2 {...stylex.props(styles.cardTitle)}>Top categories</h2>
						<p {...stylex.props(styles.cardSubtitle)}>Compared with Sep – Feb</p>
						<div {...stylex.props(styles.ranks)}>
							{topCategories.map((item) => (
								<div {...stylex.props(styles.rank)} key={item.label}>
									<span {...stylex.props(styles.rankLabel)}>
										<i {...stylex.props(styles.keyDot, item.dot)} />
										{item.label}
									</span>
									<strong {...stylex.props(styles.rankAmount)}>{naira.format(item.amount)}</strong>
									<span {...stylex.props(styles.rankDelta, styles[item.trend])}>{item.delta}</span>
									<ProgressBar value={item.amount} max={topCategories[0].amount} fillSx={item.dot} sx={styles.rankBar} />
								</div>
							))}
						</div>
						<p {...stylex.props(styles.insight)}>
							Food rose the most, by <strong {...stylex.props(styles.insightStrong)}>₦59,100</strong>, mostly
							from eating out.
						</p>
					</article>
				</section>

				<section {...stylex.props(styles.months)}>
					<h2 {...stylex.props(styles.cardTitle)}>Month by month</h2>
					<div {...stylex.props(styles.ledger, table.scroller)} role="table" aria-label="Month by month">
						<div {...stylex.props(styles.ledgerInner)}>
							<div {...stylex.props(styles.row, table.head)} role="row">
								<span>Month</span>
								<span {...stylex.props(styles.wideOnly)}>Budget used</span>
								<span {...stylex.props(styles.right)}>Spent</span>
								<span {...stylex.props(styles.right, styles.wideOnly)}>Difference</span>
							</div>
							{[...months].reverse().map((month) => {
								const difference = month.budget - month.total;
								const over = difference < 0;
								let status = "under";
								if (month.now) status = "left";
								if (over) status = "over";
								return (
									<div {...stylex.props(styles.row, table.line, styles.line)} key={month.label} role="row">
										<span {...stylex.props(styles.monthName)}>{month.long}</span>
										<ProgressBar value={month.total} max={month.budget} fillSx={styles.keySpent} sx={styles.budgetBar} />
										<strong {...stylex.props(styles.right, styles.spent)}>
											{naira.format(month.total)}
											<span {...stylex.props(styles.budget, styles.wideOnly)}> of {naira.format(month.budget)}</span>
										</strong>
										<span {...stylex.props(styles.right, styles.difference, over && styles.up)}>
											{naira.format(Math.abs(difference))} {status}
										</span>
									</div>
								);
							})}
						</div>
					</div>
				</section>
			</div>
		</>
	);
}

const categoryKey = {
	housing: "purple",
	food: "green",
	transport: "amber",
	utilities: "blue",
	lifestyle: "pink",
} as const;
