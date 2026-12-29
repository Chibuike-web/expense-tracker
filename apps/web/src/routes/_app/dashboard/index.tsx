import { Button } from "@expensetracker/ui";
import { createFileRoute, Link } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { Activity, Gauge, PiggyBank, Plus, Receipt } from "lucide-react";
import { useState, useTransition } from "react";
import { AddExpenseDialog } from "../../../components/add-expense-dialog";
import { PeriodPicker } from "../../../components/period-picker";
import { categoryDot } from "../../../categories";
import { useMeasure } from "../../../hooks/use-measure";
import { type DateRange, type Period, periodRange } from "../../../utils/date-ranges";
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
	button: { flexShrink: 0 },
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
	tileLabel: {
		alignItems: "center",
		color: color.inkSoft,
		display: "flex",
		fontSize: font.sizeSm,
		justifyContent: "space-between",
		lineHeight: font.leadingTight,
		marginBottom: space.xs,
	},
	tileValue: {
		alignItems: "baseline",
		color: color.ink,
		columnGap: space.xs,
		display: "flex",
		flexWrap: "wrap",
		fontSize: font.sizeXl,
		fontVariantNumeric: "tabular-nums",
		fontWeight: font.weightSemibold,
		lineHeight: font.leadingTight,
	},
	tileNote: { color: color.inkSoft, fontSize: font.sizeSm, fontWeight: font.weightRegular },
	tilePositive: { color: color.positive },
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
	categoryCard: { display: "flex", flexDirection: "column" },
	cardHeader: {
		alignItems: "center",
		display: "flex",
		gap: space.md,
		justifyContent: "space-between",
	},
	cardTitle: {
		color: color.ink,
		fontSize: font.sizeBase,
		fontWeight: font.weightSemibold,
	},
	categoryTitle: { lineHeight: size.controlLg },
	tabs: {
		backgroundColor: color.surfaceMuted,
		borderRadius: radius.full,
		display: "flex",
		gap: space.xxxs,
		padding: space.xxxs,
	},
	tab: {
		backgroundColor: "transparent",
		borderRadius: radius.full,
		borderWidth: 0,
		color: color.inkSoft,
		cursor: "pointer",
		fontFamily: "inherit",
		fontSize: font.sizeBase,
		fontWeight: font.weightMedium,
		height: size.controlMd,
		paddingInline: space.sm,
	},
	tabActive: {
		backgroundColor: color.surfaceSelected,
		boxShadow: shadow.tab,
		color: color.ink,
	},
	pending: { opacity: 0.6, transition: `opacity ${motion.fast}` },
	chartFrame: { height: 180, marginTop: space.xl },
	chart: { display: "block", height: "100%", overflow: "visible", width: "100%" },
	chartBar: { fill: color.accent },
	chartHatch: { stroke: color.surface, strokeWidth: 2 },
	chartBreak: { fill: color.surface },
	chartBaseline: { stroke: color.line },
	chartGrid: { stroke: color.lineSoft },
	chartLabel: { fill: color.inkSoft, fontSize: font.sizeBase },
	chartPeak: { fill: color.ink, fontSize: font.sizeBase, fontWeight: 600 },
	chartToday: { fill: color.accentInk, fontSize: font.sizeBase, fontWeight: 600 },
	split: { display: "flex", gap: 4, height: 28, marginTop: space.xs },
	splitPart: { borderRadius: radius.sm },
	legend: {
		display: "flex",
		flexDirection: "column",
		flexGrow: 1,
		gap: space.sm,
		justifyContent: "space-between",
		marginTop: space.lg,
	},
	legendRow: {
		alignItems: "center",
		display: "grid",
		gap: space.xs,
		gridTemplateColumns: "10px 1fr auto",
	},
	legendDot: { borderRadius: radius.full, height: 8, width: 8 },
	otherDot: { backgroundColor: color.inkFaint },
	legendLabel: { color: color.inkSoft },
	legendAmount: {
		color: color.ink,
		fontVariantNumeric: "tabular-nums",
		fontWeight: font.weightSemibold,
		textAlign: "right",
	},
	recent: { marginTop: space.xl },
	recentHeader: { alignItems: "baseline", display: "flex", justifyContent: "space-between" },
	viewAll: {
		borderRadius: radius.sm,
		color: color.accentInk,
		fontWeight: font.weightMedium,
		textDecorationLine: { default: "none", ":hover": "underline" },
	},
	ledger: {
		borderColor: color.line,
		borderRadius: radius.lg,
		borderStyle: "solid",
		borderWidth: 1,
		fontVariantNumeric: "tabular-nums",
		display: { default: "block", "@media (max-width: 720px)": "none" },
		marginTop: space.sm,
		overflowX: "auto",
		scrollbarWidth: "none",
	},
	ledgerInner: { minWidth: 640 },
	list: {
		borderColor: color.line,
		borderRadius: radius.lg,
		borderStyle: "solid",
		borderWidth: 1,
		display: { default: "none", "@media (max-width: 720px)": "block" },
		listStyle: "none",
		marginTop: space.sm,
		overflow: "hidden",
		padding: 0,
	},
	listItem: {
		alignItems: "center",
		borderBottomColor: color.line,
		borderBottomStyle: "solid",
		borderBottomWidth: { default: 1, ":last-child": 0 },
		display: "flex",
		gap: space.md,
		justifyContent: "space-between",
		paddingBlock: space.sm,
		paddingInline: space.md,
	},
	listText: { display: "flex", flexDirection: "column", gap: space.xxs, minWidth: 0 },
	listMeta: {
		alignItems: "center",
		color: color.inkSoft,
		display: "flex",
		gap: space.xs,
	},
	row: {
		alignItems: "center",
		columnGap: space.xl,
		display: "grid",
		gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.4fr) 100px 130px 120px",
		paddingInline: space.lg,
	},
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
	headAmount: { textAlign: "right" },
	line: {
		backgroundColor: { default: color.surface, ":hover": color.surfaceHover },
		borderBottomColor: color.line,
		borderBottomStyle: "solid",
		borderBottomWidth: { default: 1, ":last-child": 0 },
		minHeight: 52,
		transition: `background-color ${motion.fast}`,
	},
	name: {
		color: color.ink,
		fontWeight: font.weightMedium,
		overflow: "hidden",
		textOverflow: "ellipsis",
		whiteSpace: "nowrap",
	},
	detail: {
		color: color.inkSoft,
		overflow: "hidden",
		textOverflow: "ellipsis",
		whiteSpace: "nowrap",
	},
	date: { color: color.inkSoft, whiteSpace: "nowrap" },
	category: {
		alignItems: "center",
		color: color.inkSoft,
		display: "inline-flex",
		gap: space.xs,
	},
	amount: {
		color: color.ink,
		fontWeight: font.weightSemibold,
		textAlign: "right",
		whiteSpace: "nowrap",
	},
});

export const Route = createFileRoute("/_app/dashboard/")({
	component: Dashboard,
});

const dailySpend = [23, 4.8, 29, 7.7, 20, 25, 16.8, 8, 8.5, 15, 13.5, 185.5, 9.2, 24, 38.5];
const weeklySpend = [126.3, 263.7, 38.5];

const categorySpend = [
	{ label: "Housing", amount: 180000, dot: categoryDot.purple },
	{ label: "Food", amount: 96000, dot: categoryDot.green },
	{ label: "Transport", amount: 65000, dot: categoryDot.amber },
	{ label: "Utilities", amount: 47500, dot: categoryDot.blue },
	{ label: "Lifestyle", amount: 40000, dot: categoryDot.pink },
];

const recent = [
	{ name: "Green Basket Market", detail: "Weekly groceries", date: "Aug 15", category: "Food", dot: categoryDot.green, amount: 38500 },
	{ name: "Northside Fuel", detail: "Fuel top-up", date: "Aug 14", category: "Transport", dot: categoryDot.amber, amount: 24000 },
	{ name: "CityRide", detail: "Trip to Victoria Island", date: "Aug 13", category: "Transport", dot: categoryDot.amber, amount: 6200 },
	{ name: "The Daily Grind", detail: "Coffee", date: "Aug 13", category: "Food", dot: categoryDot.green, amount: 3000 },
	{ name: "Urban Apartments", detail: "August rent", date: "Aug 12", category: "Housing", dot: categoryDot.purple, amount: 180000 },
];

const naira = new Intl.NumberFormat("en-NG", {
	style: "currency",
	currency: "NGN",
	maximumFractionDigits: 0,
});

type Selection = { period: Period | "custom"; range: DateRange };

function Dashboard() {
	const [selection, setSelection] = useState<Selection>({
		period: "this-month",
		range: periodRange("this-month"),
	});
	const [expenseDialogOpen, setExpenseDialogOpen] = useState(false);
	const [view, setView] = useState<"daily" | "weekly">("daily");
	const [isPending, startView] = useTransition();
	const [chartRef, chart] = useMeasure<HTMLDivElement>();

	const values = view === "daily" ? dailySpend : weeklySpend;
	const axisTop = view === "daily" ? 40 : 300;
	const slot = (chart.width - 48) / values.length;
	const barWidth = slot * (view === "daily" ? 0.7 : 0.5);
	const todayX = chart.width - Math.max(slot / 2, 20);
	const secondWeek = view === "daily" ? 7 : 1;

	const biggestFirst = [...categorySpend].sort((a, b) => b.amount - a.amount);
	let shownCategories = biggestFirst;
	if (biggestFirst.length > 5) {
		const others = biggestFirst.slice(4);
		const otherAmount = others.reduce((sum, item) => sum + item.amount, 0);
		shownCategories = [
			...biggestFirst.slice(0, 4),
			{ label: "Other", amount: otherAmount, dot: styles.otherDot },
		];
	}

	return (
		<>
			<header {...stylex.props(styles.header)}>
				<h1 {...stylex.props(styles.title)}>Overview</h1>
				<div {...stylex.props(styles.actions)}>
					<PeriodPicker
						value={selection.period}
						range={selection.range}
						onPeriodChange={(period) => startView(() => setSelection({ period, range: periodRange(period) }))}
						onRangeApply={(range) => startView(() => setSelection({ period: "custom", range }))}
					/>
					<Button size="sm" sx={styles.button} onClick={() => setExpenseDialogOpen(true)}>
						<Plus size={16} />
						Add expense
					</Button>
					<AddExpenseDialog open={expenseDialogOpen} onOpenChange={setExpenseDialogOpen} />
				</div>
			</header>
			<div {...stylex.props(page.root)}>
				<section {...stylex.props(styles.strip)} aria-label="Key figures">
					<div {...stylex.props(styles.tile)}>
						<span {...stylex.props(styles.tileLabel)}>
							Spent
							<Receipt size={15} />
						</span>
						<strong {...stylex.props(styles.tileValue)}>
							₦428,500
							<span {...stylex.props(styles.tileNote, styles.tilePositive)}>↘ 8.4% vs. July</span>
						</strong>
					</div>
					<div {...stylex.props(styles.tile)}>
						<span {...stylex.props(styles.tileLabel)}>
							Remaining
							<PiggyBank size={15} />
						</span>
						<strong {...stylex.props(styles.tileValue)}>₦221,500</strong>
					</div>
					<div {...stylex.props(styles.tile)}>
						<span {...stylex.props(styles.tileLabel)}>
							Daily average
							<Activity size={15} />
						</span>
						<strong {...stylex.props(styles.tileValue)}>₦28,567</strong>
					</div>
					<div {...stylex.props(styles.tile)}>
						<span {...stylex.props(styles.tileLabel)}>
							Safe to spend a day
							<Gauge size={15} />
						</span>
						<strong {...stylex.props(styles.tileValue)}>₦13,844</strong>
					</div>
				</section>

				<section {...stylex.props(styles.columns)}>
					<article {...stylex.props(styles.card)} aria-labelledby="spending-title">
						<div {...stylex.props(styles.cardHeader)}>
							<h2 {...stylex.props(styles.cardTitle)} id="spending-title">
								Spending
							</h2>
							<div {...stylex.props(styles.tabs)} role="tablist" aria-label="Chart interval">
								<button
									{...stylex.props(styles.tab, view === "daily" && styles.tabActive)}
									role="tab"
									aria-selected={view === "daily"}
									type="button"
									onClick={() => startView(() => setView("daily"))}
								>
									Daily
								</button>
								<button
									{...stylex.props(styles.tab, view === "weekly" && styles.tabActive)}
									role="tab"
									aria-selected={view === "weekly"}
									type="button"
									onClick={() => startView(() => setView("weekly"))}
								>
									Weekly
								</button>
							</div>
						</div>

						<div {...stylex.props(styles.chartFrame)} ref={chartRef}>
							{chart.width > 0 && (
								<svg
									{...stylex.props(styles.chart, isPending && styles.pending)}
									role="img"
									aria-label={view === "daily" ? "Spending per day this month" : "Spending per week this month"}
								>
									<defs>
										<pattern id="spend-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
											<line {...stylex.props(styles.chartHatch)} x1="0" y1="0" x2="0" y2="5" />
										</pattern>
									</defs>
									<line {...stylex.props(styles.chartGrid)} x1="48" x2={chart.width} y1="20" y2="20" />
									<line {...stylex.props(styles.chartGrid)} x1="48" x2={chart.width} y1="88" y2="88" />
									<line {...stylex.props(styles.chartBaseline)} x1="48" x2={chart.width} y1="156" y2="156" />
									<text {...stylex.props(styles.chartLabel)} x="0" y="25">
										₦{axisTop}k
									</text>
									<text {...stylex.props(styles.chartLabel)} x="0" y="93">
										₦{axisTop / 2}k
									</text>
									{values.map((value, index) => {
										const clipped = value > axisTop;
										const height = clipped ? 148 : (value / axisTop) * 136;
										const x = 48 + index * slot + (slot - barWidth) / 2;
										const y = 156 - height;
										return (
											<g key={index}>
												<rect {...stylex.props(styles.chartBar)} x={x} y={y} width={barWidth} height={height} rx="5" />
												{index === values.length - 1 && (
													<rect fill="url(#spend-hatch)" x={x} y={y} width={barWidth} height={height} rx="5" />
												)}
												{clipped && (
													<>
														<path
															{...stylex.props(styles.chartBreak)}
															d={`M${x - 4} ${y + 30} L${x + barWidth + 4} ${y + 20} L${x + barWidth + 4} ${y + 26} L${x - 4} ${y + 36} Z`}
														/>
														<text {...stylex.props(styles.chartPeak)} x={x + barWidth / 2} y={y - 7} textAnchor="middle">
															{naira.format(value * 1000)}
														</text>
													</>
												)}
											</g>
										);
									})}
									<text {...stylex.props(styles.chartLabel)} x={48 + slot / 2} y="176" textAnchor="middle">
										Aug 1
									</text>
									<text {...stylex.props(styles.chartLabel)} x={48 + (secondWeek + 0.5) * slot} y="176" textAnchor="middle">
										Aug 8
									</text>
									<text {...stylex.props(styles.chartToday)} x={todayX} y="176" textAnchor="middle">
										Today
									</text>
								</svg>
							)}
						</div>
					</article>

					<article {...stylex.props(styles.card, styles.categoryCard)}>
						<h2 {...stylex.props(styles.cardTitle, styles.categoryTitle)}>By category</h2>
						<div {...stylex.props(styles.split)} aria-hidden="true">
							{shownCategories.map((item) => (
								<i
									{...stylex.props(styles.splitPart, item.dot)}
									key={item.label}
									style={{ flex: item.amount }}
								/>
							))}
						</div>
						<div {...stylex.props(styles.legend)}>
							{shownCategories.map((item) => (
								<div {...stylex.props(styles.legendRow)} key={item.label}>
									<span {...stylex.props(styles.legendDot, item.dot)} />
									<span {...stylex.props(styles.legendLabel)}>{item.label}</span>
									<strong {...stylex.props(styles.legendAmount)}>{naira.format(item.amount)}</strong>
								</div>
							))}
						</div>
					</article>
				</section>

				<section {...stylex.props(styles.recent)}>
					<div {...stylex.props(styles.recentHeader)}>
						<h2 {...stylex.props(styles.cardTitle)}>Recent expenses</h2>
						<Link {...stylex.props(styles.viewAll)} search={{ page: 1 }} to="/expenses">
							View all
						</Link>
					</div>
					<div {...stylex.props(styles.ledger)} role="table" aria-label="Recent expenses">
						<div {...stylex.props(styles.ledgerInner)}>
							<div {...stylex.props(styles.row, styles.head)} role="row">
								<span>Expense</span>
								<span>Description</span>
								<span>Date</span>
								<span>Category</span>
								<span {...stylex.props(styles.headAmount)}>Amount</span>
							</div>
							{recent.map((item) => (
								<div {...stylex.props(styles.row, styles.line)} key={item.name} role="row">
									<strong {...stylex.props(styles.name)}>{item.name}</strong>
									<span {...stylex.props(styles.detail)}>{item.detail}</span>
									<span {...stylex.props(styles.date)}>{item.date}</span>
									<span {...stylex.props(styles.category)}>
										<span {...stylex.props(styles.legendDot, item.dot)} />
										{item.category}
									</span>
									<strong {...stylex.props(styles.amount)}>{naira.format(item.amount)}</strong>
								</div>
							))}
						</div>
					</div>
					<ul {...stylex.props(styles.list)} aria-label="Recent expenses">
						{recent.map((item) => (
							<li {...stylex.props(styles.listItem)} key={item.name}>
								<div {...stylex.props(styles.listText)}>
									<strong {...stylex.props(styles.name)}>{item.name}</strong>
									<span {...stylex.props(styles.listMeta)}>
										<span {...stylex.props(styles.legendDot, item.dot)} />
										{item.category} · {item.date}
									</span>
								</div>
								<strong {...stylex.props(styles.amount)}>{naira.format(item.amount)}</strong>
							</li>
						))}
					</ul>
				</section>
			</div>
		</>
	);
}
