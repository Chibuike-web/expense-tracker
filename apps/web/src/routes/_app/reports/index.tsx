import { Button } from "@expensetracker/ui";
import { createFileRoute } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { Activity, CircleCheck, Download, Receipt, TrendingUp } from "lucide-react";
import { useState, useTransition } from "react";
import { PeriodPicker } from "../../../components/period-picker";
import { categoryDot } from "../../../categories";
import { useMeasure } from "../../../hooks/use-measure";
import { type DateRange, type Period, periodRange } from "../../../utils/date-ranges";
import { page } from "../../../ui-styles";
import { color, font, motion, radius, size, space } from "../../../tokens.stylex";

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
	strip: {
		backgroundColor: color.line,
		borderColor: color.line,
		borderRadius: radius.lg,
		borderStyle: "solid",
		borderWidth: 1,
		display: "grid",
		gap: 1,
		gridTemplateColumns: {
			default: "repeat(4, 1fr)",
			"@media (max-width: 920px)": "repeat(2, 1fr)",
			"@media (max-width: 560px)": "1fr",
		},
		overflow: "hidden",
	},
	tile: {
		backgroundColor: color.surface,
		display: "flex",
		flexDirection: "column",
		paddingBlock: space.md,
		paddingInline: space.lg,
	},
	tileLabel: { color: color.inkSoft, fontSize: font.sizeSm, marginBottom: space.xs },
	tileValue: {
		color: color.ink,
		fontSize: font.sizeXl,
		fontVariantNumeric: "tabular-nums",
		fontWeight: font.weightSemibold,
		lineHeight: font.leadingTight,
	},
	tileFoot: {
		alignItems: "center",
		color: color.inkSoft,
		display: "flex",
		fontSize: font.sizeSm,
		gap: space.sm,
		justifyContent: "space-between",
		marginTop: space.xs,
	},
	positive: { color: color.positive },
	columns: {
		display: "grid",
		gap: space.md,
		gridTemplateColumns: {
			default: "minmax(0, 1fr) 340px",
			"@media (max-width: 1020px)": "1fr",
		},
		marginTop: space.md,
	},
	card: {
		borderColor: color.line,
		borderRadius: radius.lg,
		borderStyle: "solid",
		borderWidth: 1,
		padding: space.lg,
	},
	cardHeader: { alignItems: "flex-start", display: "flex", flexWrap: "wrap", gap: space.md, justifyContent: "space-between" },
	cardTitle: { color: color.ink, fontSize: font.sizeBase, fontWeight: font.weightSemibold },
	cardSubtitle: { color: color.inkFaint, fontSize: font.sizeSm, marginTop: space.xxs },
	total: {
		color: color.ink,
		display: { default: "inline", "@media (max-width: 560px)": "block" },
		fontSize: font.sizeXl,
		fontVariantNumeric: "tabular-nums",
		fontWeight: font.weightSemibold,
		marginRight: space.xs,
	},
	tabs: {
		backgroundColor: color.surfaceMuted,
		borderRadius: radius.md,
		display: "flex",
		gap: space.xxxs,
		padding: space.xxxs,
	},
	tab: {
		backgroundColor: "transparent",
		borderRadius: radius.sm,
		borderWidth: 0,
		color: color.inkFaint,
		cursor: "pointer",
		fontFamily: "inherit",
		fontSize: font.sizeBase,
		fontWeight: font.weightMedium,
		height: size.controlSm,
		paddingInline: space.sm,
	},
	tabActive: {
		backgroundColor: color.surface,
		boxShadow: "0 1px 2px rgb(16 17 20 / 8%)",
		color: color.ink,
	},
	chartFrame: { marginTop: space.md },
	chart: { display: "block", overflow: "visible", width: "100%" },
	pending: { opacity: 0.6, transition: `opacity ${motion.fast}` },
	baseline: { stroke: color.line },
	grid: { stroke: color.lineSoft },
	axis: { fill: color.inkSoft, fontSize: font.sizeBase },
	monthLabel: { fill: color.inkSoft, fontSize: font.sizeBase },
	monthNow: { fill: color.accentInk, fontSize: font.sizeBase, fontWeight: 600 },
	monthValue: { fill: color.ink, fontSize: font.sizeBase, fontWeight: 600 },
	monthOver: { fill: color.negative, fontSize: font.sizeBase, fontWeight: 600 },
	budgetLine: {
		fill: "none",
		stroke: color.inkFaint,
		strokeDasharray: "5 5",
		strokeWidth: 1.2,
	},
	barSpent: { fill: color.accent },
	barOver: { fill: color.negative },
	hatch: { stroke: color.surface, strokeWidth: 2 },
	purple: { fill: color.tagPurple },
	green: { fill: color.tagGreen },
	amber: { fill: color.tagAmber },
	blue: { fill: color.tagBlue },
	pink: { fill: color.tagPink },
	keys: {
		color: color.inkSoft,
		display: "flex",
		flexWrap: "wrap",
		gap: space.md,
		marginTop: space.md,
	},
	key: { alignItems: "center", display: "inline-flex", gap: space.xxs },
	keyDot: { borderRadius: 2, height: 8, width: 8 },
	keyOver: { backgroundColor: color.negative },
	keyDash: {
		borderTopColor: color.inkFaint,
		borderTopStyle: "dashed",
		borderTopWidth: 1,
		width: 14,
	},
	minis: {
		borderTopColor: color.lineSoft,
		borderTopStyle: "solid",
		borderTopWidth: 1,
		display: "grid",
		gap: space.md,
		gridTemplateColumns: { default: "repeat(3, 1fr)", "@media (max-width: 560px)": "1fr" },
		marginTop: space.lg,
		paddingTop: space.md,
	},
	miniLabel: { color: color.inkFaint, display: "block", fontSize: font.sizeSm, marginBottom: space.xs },
	miniValue: { color: color.ink, fontWeight: font.weightSemibold },
	ranks: { display: "flex", flexDirection: "column", gap: space.xxs, marginTop: space.md },
	rank: {
		alignItems: "center",
		borderRadius: radius.sm,
		display: "grid",
		gridTemplateColumns: "24px 1fr auto 56px",
		height: 36,
		overflow: "hidden",
		paddingInline: space.xs,
		position: "relative",
	},
	rankShare: { bottom: 0, left: 0, position: "absolute", top: 0, zIndex: 0 },
	rankCell: { alignItems: "center", display: "inline-flex", gap: space.xs, position: "relative", zIndex: 1 },
	rankNumber: { color: color.inkFaint },
	rankAmount: {
		color: color.ink,
		fontVariantNumeric: "tabular-nums",
		fontWeight: font.weightSemibold,
		position: "relative",
		zIndex: 1,
	},
	rankDelta: {
		fontSize: font.sizeSm,
		fontVariantNumeric: "tabular-nums",
		position: "relative",
		textAlign: "right",
		zIndex: 1,
	},
	up: { color: color.negative },
	down: { color: color.positive },
	flat: { color: color.inkFaint },
	dot: { borderRadius: radius.full, height: 8, width: 8 },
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
	ledger: {
		borderColor: color.line,
		borderRadius: radius.lg,
		borderStyle: "solid",
		borderWidth: 1,
		fontVariantNumeric: "tabular-nums",
		marginTop: space.sm,
		overflow: "hidden",
	},
	row: {
		alignItems: "center",
		columnGap: space.xl,
		display: "grid",
		gridTemplateColumns: {
			default: "120px minmax(0, 1fr) 100px 100px 130px",
			"@container (max-width: 760px)": "minmax(0, 1fr) max-content",
		},
		paddingInline: { default: space.lg, "@container (max-width: 760px)": space.md },
	},
	wideOnly: { display: { default: "inline", "@container (max-width: 760px)": "none" } },
	head: {
		backgroundColor: color.surfaceSunken,
		borderBottomColor: color.line,
		borderBottomStyle: "solid",
		borderBottomWidth: 1,
		color: color.inkSoft,
		fontSize: font.sizeSm,
		fontWeight: font.weightMedium,
		minHeight: 40,
	},
	line: {
		backgroundColor: { default: color.surface, ":hover": color.surfaceHover },
		borderBottomColor: color.line,
		borderBottomStyle: "solid",
		borderBottomWidth: { default: 1, ":last-child": 0 },
		minHeight: 52,
		paddingBlock: { default: 0, "@container (max-width: 760px)": space.sm },
		rowGap: space.xxs,
	},
	right: { textAlign: "right" },
	monthName: { color: color.ink, fontWeight: font.weightMedium },
	change: {
		alignItems: "center",
		color: color.inkSoft,
		display: "inline-flex",
		gap: space.xs,
		gridRow: { default: "auto", "@container (max-width: 760px)": "2" },
	},
	spent: {
		color: color.ink,
		fontWeight: font.weightSemibold,
		gridColumn: { default: "auto", "@container (max-width: 760px)": "2" },
	},
	budgetCell: { color: color.inkFaint },
});

type MonthData = {
	label: string;
	long: string;
	total: number;
	budget: number;
	parts: { housing: number; food: number; transport: number; utilities: number; lifestyle: number };
	change: { text: string; dot: stylex.StyleXStyles };
	now?: boolean;
};

const months: MonthData[] = [
	{ label: "Mar", long: "March", total: 548600, budget: 500000, parts: { housing: 180000, food: 110000, transport: 75000, utilities: 43000, lifestyle: 140600 }, change: { text: "Lifestyle +₦31,000", dot: categoryDot.pink } },
	{ label: "Apr", long: "April", total: 392400, budget: 500000, parts: { housing: 180000, food: 80000, transport: 50000, utilities: 45000, lifestyle: 37400 }, change: { text: "Food −₦18,600", dot: categoryDot.green } },
	{ label: "May", long: "May", total: 371800, budget: 500000, parts: { housing: 180000, food: 75000, transport: 45000, utilities: 46000, lifestyle: 25800 }, change: { text: "Lifestyle −₦12,300", dot: categoryDot.pink } },
	{ label: "Jun", long: "June", total: 405300, budget: 500000, parts: { housing: 180000, food: 85000, transport: 60000, utilities: 52000, lifestyle: 28300 }, change: { text: "Utilities +₦9,800", dot: categoryDot.blue } },
	{ label: "Jul", long: "July", total: 467800, budget: 500000, parts: { housing: 180000, food: 106000, transport: 91000, utilities: 57000, lifestyle: 33800 }, change: { text: "Transport +₦21,500", dot: categoryDot.amber } },
	{ label: "Aug", long: "August (so far)", total: 428500, budget: 650000, parts: { housing: 180000, food: 96000, transport: 65000, utilities: 47500, lifestyle: 40000 }, change: { text: "Food +₦14,000", dot: categoryDot.green }, now: true },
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
	{ label: "Housing", amount: 1080000, delta: "0%", trend: "flat", share: 100, dot: categoryDot.purple, soft: color.tagPurpleSoft },
	{ label: "Food", amount: 552000, delta: "+12%", trend: "up", share: 51, dot: categoryDot.green, soft: color.tagGreenSoft },
	{ label: "Transport", amount: 386000, delta: "−4%", trend: "down", share: 36, dot: categoryDot.amber, soft: color.tagAmberSoft },
	{ label: "Lifestyle", amount: 305900, delta: "+9%", trend: "up", share: 28, dot: categoryDot.pink, soft: color.tagPinkSoft },
	{ label: "Utilities", amount: 290500, delta: "+3%", trend: "up", share: 27, dot: categoryDot.blue, soft: color.tagBlueSoft },
] as const;

const naira = new Intl.NumberFormat("en-NG", {
	style: "currency",
	currency: "NGN",
	maximumFractionDigits: 0,
});

const chartHeight = 210;
const chartScale = 142.9 / 500000;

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
	const [isPending, startView] = useTransition();
	const [chartRef, chart] = useMeasure<HTMLDivElement>();

	const budgetY = (value: number) => chartHeight - value * chartScale;
	const slot = (chart.width - 52) / months.length;
	const barWidth = Math.min(slot * 0.6, 56);
	const roomForAmounts = slot > 72;
	const budgetPath = `M52 ${budgetY(500000)} H${chart.width - slot} V${budgetY(650000)} H${chart.width}`;

	return (
		<div {...stylex.props(page.root)}>
			<header {...stylex.props(styles.header)}>
				<h1 {...stylex.props(styles.title)}>Reports</h1>
				<div {...stylex.props(styles.actions)}>
					<PeriodPicker
						value={selection.period}
						range={selection.range}
						onPeriodChange={(period) => startView(() => setSelection({ period, range: periodRange(period) }))}
						onRangeApply={(range) => startView(() => setSelection({ period: "custom", range }))}
					/>
					<Button variant="secondary" size="sm" type="button">
						<Download size={16} /> Export
					</Button>
				</div>
			</header>

			<section {...stylex.props(styles.strip)} aria-label="Key figures">
				<div {...stylex.props(styles.tile)}>
					<span {...stylex.props(styles.tileLabel)}>Total spent</span>
					<strong {...stylex.props(styles.tileValue)}>₦2,614,400</strong>
					<span {...stylex.props(styles.tileFoot)}>
						Mar – Aug 2026
						<Receipt size={15} />
					</span>
				</div>
				<div {...stylex.props(styles.tile)}>
					<span {...stylex.props(styles.tileLabel)}>Monthly average</span>
					<strong {...stylex.props(styles.tileValue)}>₦435,700</strong>
					<span {...stylex.props(styles.tileFoot)}>
						↗ 5.2% vs. Sep – Feb
						<Activity size={15} />
					</span>
				</div>
				<div {...stylex.props(styles.tile)}>
					<span {...stylex.props(styles.tileLabel)}>Highest month</span>
					<strong {...stylex.props(styles.tileValue)}>₦548,600</strong>
					<span {...stylex.props(styles.tileFoot)}>
						March · ₦48,600 over budget
						<TrendingUp size={15} />
					</span>
				</div>
				<div {...stylex.props(styles.tile)}>
					<span {...stylex.props(styles.tileLabel)}>Months on budget</span>
					<strong {...stylex.props(styles.tileValue)}>5 of 6</strong>
					<span {...stylex.props(styles.tileFoot)}>
						<span {...stylex.props(styles.positive)}>Only March went over</span>
						<CircleCheck size={15} />
					</span>
				</div>
			</section>

			<section {...stylex.props(styles.columns)}>
				<article {...stylex.props(styles.card)}>
					<div {...stylex.props(styles.cardHeader)}>
						<div>
							<h2 {...stylex.props(styles.cardTitle)}>Monthly spending</h2>
							<p {...stylex.props(styles.cardSubtitle)}>
								<strong {...stylex.props(styles.total)}>₦2,614,400</strong>
								over 6 months · ₦435,700 a month
							</p>
						</div>
						<div {...stylex.props(styles.tabs)} role="tablist" aria-label="Chart view">
							<button
								{...stylex.props(styles.tab, view === "total" && styles.tabActive)}
								aria-selected={view === "total"}
								role="tab"
								type="button"
								onClick={() => startView(() => setView("total"))}
							>
								Total
							</button>
							<button
								{...stylex.props(styles.tab, view === "category" && styles.tabActive)}
								aria-selected={view === "category"}
								role="tab"
								type="button"
								onClick={() => startView(() => setView("category"))}
							>
								By category
							</button>
						</div>
					</div>

					<div {...stylex.props(styles.chartFrame)} ref={chartRef}>
						{chart.width > 0 && (
							<svg
								{...stylex.props(styles.chart, isPending && styles.pending)}
								height={roomForAmounts ? 254 : 236}
								role="img"
								aria-label="Spending per month compared with budget"
							>
								<defs>
									<pattern id="report-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
										<line {...stylex.props(styles.hatch)} x1="0" y1="0" x2="0" y2="5" />
									</pattern>
								</defs>
								<line {...stylex.props(styles.baseline)} x1="52" x2={chart.width} y1={chartHeight} y2={chartHeight} />
								<line {...stylex.props(styles.grid)} x1="52" x2={chart.width} y1={budgetY(250000)} y2={budgetY(250000)} />
								<text {...stylex.props(styles.axis)} x="0" y={budgetY(250000) + 5}>
									₦250k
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

								<path {...stylex.props(styles.budgetLine)} d={budgetPath} />
								<text {...stylex.props(styles.axis)} x="0" y={budgetY(500000) + 5}>
									₦500k
								</text>
								<text {...stylex.props(styles.axis)} x={chart.width} y={budgetY(650000) - 6} textAnchor="end">
									₦650k
								</text>

								{months.map((month, index) => (
									<g key={month.label} textAnchor="middle">
										<text
											{...stylex.props(month.now ? styles.monthNow : styles.monthLabel)}
											x={52 + index * slot + slot / 2}
											y="232"
										>
											{month.now && roomForAmounts ? `${month.label} so far` : month.label}
										</text>
										{roomForAmounts && (
											<text
												{...stylex.props(month.total > month.budget ? styles.monthOver : styles.monthValue)}
												x={52 + index * slot + slot / 2}
												y="252"
											>
												{naira.format(month.total)}
											</text>
										)}
									</g>
								))}
							</svg>
						)}
					</div>

					<div {...stylex.props(styles.keys)}>
						{view === "total" ? (
							<>
								<span {...stylex.props(styles.key)}>
									<i {...stylex.props(styles.keyDot, categoryDot.blue)} /> Spent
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
						<span {...stylex.props(styles.key)}>
							<i {...stylex.props(styles.keyDash)} /> Budget
						</span>
					</div>

					<div {...stylex.props(styles.minis)}>
						<div>
							<span {...stylex.props(styles.miniLabel)}>Lowest month</span>
							<strong {...stylex.props(styles.miniValue)}>₦371,800 · May</strong>
						</div>
						<div>
							<span {...stylex.props(styles.miniLabel)}>Biggest rise</span>
							<strong {...stylex.props(styles.miniValue)}>₦62,500 · Jun to Jul</strong>
						</div>
						<div>
							<span {...stylex.props(styles.miniLabel)}>Rent share</span>
							<strong {...stylex.props(styles.miniValue)}>41% of spending</strong>
						</div>
					</div>
				</article>

				<article {...stylex.props(styles.card)}>
					<h2 {...stylex.props(styles.cardTitle)}>Top categories</h2>
					<p {...stylex.props(styles.cardSubtitle)}>Mar – Aug, change vs. Sep – Feb</p>
					<div {...stylex.props(styles.ranks)}>
						{topCategories.map((item, index) => (
							<div {...stylex.props(styles.rank)} key={item.label}>
								<span
									{...stylex.props(styles.rankShare)}
									style={{ backgroundColor: item.soft, width: `${item.share}%` }}
								/>
								<span {...stylex.props(styles.rankCell, styles.rankNumber)}>{index + 1}</span>
								<span {...stylex.props(styles.rankCell)}>
									<i {...stylex.props(styles.dot, item.dot)} />
									{item.label}
								</span>
								<strong {...stylex.props(styles.rankAmount)}>{naira.format(item.amount)}</strong>
								<span
									{...stylex.props(
										styles.rankDelta,
										item.trend === "up" ? styles.up : item.trend === "down" ? styles.down : styles.flat,
									)}
								>
									{item.delta}
								</span>
							</div>
						))}
					</div>
					<p {...stylex.props(styles.insight)}>
						Food rose the most, <strong {...stylex.props(styles.insightStrong)}>₦59,100</strong> more than
						the six months before, mostly from eating out.
					</p>
				</article>
			</section>

			<section {...stylex.props(styles.months)}>
				<h2 {...stylex.props(styles.cardTitle)}>Month by month</h2>
				<div {...stylex.props(styles.ledger)} role="table" aria-label="Month by month">
					<div {...stylex.props(styles.row, styles.head)} role="row">
						<span>Month</span>
						<span {...stylex.props(styles.wideOnly)}>Biggest change</span>
						<span {...stylex.props(styles.right)}>Spent</span>
						<span {...stylex.props(styles.right, styles.wideOnly)}>Budget</span>
						<span {...stylex.props(styles.right, styles.wideOnly)}>Difference</span>
					</div>
					{[...months].reverse().map((month) => {
						const difference = month.budget - month.total;
						const over = difference < 0;
						let status = "under";
						if (month.now) status = "left";
						if (over) status = "over";
						return (
							<div {...stylex.props(styles.row, styles.line)} key={month.label} role="row">
								<span {...stylex.props(styles.monthName)}>{month.long}</span>
								<span {...stylex.props(styles.change)}>
									<i {...stylex.props(styles.dot, month.change.dot)} />
									{month.change.text}
								</span>
								<strong {...stylex.props(styles.right, styles.spent)}>{naira.format(month.total)}</strong>
								<span {...stylex.props(styles.right, styles.budgetCell, styles.wideOnly)}>{naira.format(month.budget)}</span>
								<span {...stylex.props(styles.right, over ? styles.up : styles.positive)}>
									{naira.format(Math.abs(difference))} {status}
								</span>
							</div>
						);
					})}
				</div>
			</section>
		</div>
	);
}

const categoryKey = {
	housing: "purple",
	food: "green",
	transport: "amber",
	utilities: "blue",
	lifestyle: "pink",
} as const;
