import { Button, Tab, Tabs, TooltipProvider } from "@expensetracker/ui";
import { createFileRoute, Link } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { Gauge, PiggyBank, Plus, Receipt } from "lucide-react";
import { format } from "date-fns";
import { type KeyboardEvent, useState, useTransition } from "react";
import { AddExpenseDialog } from "../../../components/add-expense-dialog";
import { EmptyState } from "../../../components/empty-state";
import { PeriodPicker } from "../../../components/period-picker";
import { SpendingColumn } from "../../../components/spending-column";
import { CategoryTile } from "../../../components/category-tile";
import { categoryDot } from "../../../categories";
import { expenses } from "../../../expenses";
import { useMeasure } from "../../../hooks/use-measure";
import { type DateRange, type Period, periodRange } from "../../../utils/date-ranges";
import { page, table } from "../../../ui-styles";
import { color, font, motion, radius, size, space } from "../../../tokens.stylex";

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
			default: "repeat(3, 1fr)",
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
	columns: {
		display: "grid",
		gap: space.md,
		gridTemplateColumns: {
			default: "minmax(0, 1fr) 340px",
			"@container (max-width: 880px)": "1fr",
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
	pending: { opacity: 0.6, transition: `opacity ${motion.fast}` },
	chartFrame: { height: 180, marginTop: space.xl, position: "relative" },
	chartColumns: { bottom: 0, display: "flex", left: 48, position: "absolute", right: 0, top: 0 },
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
		display: { default: "block", "@media (max-width: 720px)": "none" },
		fontVariantNumeric: "tabular-nums",
		marginTop: space.sm,
	},
	ledgerInner: { minWidth: 760 },
	list: {
		display: { default: "none", "@media (max-width: 720px)": "block" },
		listStyle: "none",
		marginTop: space.xs,
		padding: 0,
	},
	listItem: {
		alignItems: "center",
		display: "flex",
		gap: space.sm,
		paddingBlock: space.sm,
	},
	listText: { display: "flex", flex: 1, flexDirection: "column", gap: space.xxs, minWidth: 0 },
	listMeta: { color: color.inkSoft },
	row: {
		alignItems: "center",
		columnGap: space.md,
		display: "grid",
		gridTemplateColumns: "32px minmax(0, 1fr) minmax(0, 1.2fr) 104px 88px 112px",
		paddingInline: space.md,
	},
	headExpense: { gridColumn: "1 / 3" },
	headAmount: { textAlign: "right" },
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
	soft: { color: color.inkSoft, whiteSpace: "nowrap" },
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
const today = dailySpend.length;

const categorySpend = [
	{ label: "Housing", amount: 180000, dot: categoryDot.purple },
	{ label: "Food", amount: 96000, dot: categoryDot.green },
	{ label: "Transport", amount: 65000, dot: categoryDot.amber },
	{ label: "Utilities", amount: 47500, dot: categoryDot.blue },
	{ label: "Lifestyle", amount: 40000, dot: categoryDot.pink },
];

const recent = [
	{ name: "Green Basket Market", detail: "Weekly groceries", date: "Aug 15", category: "Food", amount: 38500 },
	{ name: "Northside Fuel", detail: "Fuel top-up", date: "Aug 14", category: "Transport", amount: 24000 },
	{ name: "CityRide", detail: "Trip to Victoria Island", date: "Aug 13", category: "Transport", amount: 6200 },
	{ name: "The Daily Grind", detail: "Coffee", date: "Aug 13", category: "Food", amount: 3000 },
	{ name: "Urban Apartments", detail: "August rent", date: "Aug 12", category: "Housing", amount: 180000 },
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
	const [openColumn, setOpenColumn] = useState<string | null>(null);
	const [isPending, startView] = useTransition();
	const [chartRef, chart] = useMeasure<HTMLDivElement>();

	const values = view === "daily" ? dailySpend : weeklySpend;
	const axisTop = view === "daily" ? 40 : 300;
	const slot = (chart.width - 48) / values.length;
	const barWidth = slot * (view === "daily" ? 0.7 : 0.5);
	const todayX = chart.width - Math.max(slot / 2, 20);
	const secondWeek = view === "daily" ? 7 : 1;

	const columns = values.map((value, index) => {
		let firstDay = index + 1;
		let lastDay = firstDay;
		let title = format(new Date(2026, 7, firstDay), "EEE, MMM d");
		if (view === "weekly") {
			firstDay = index * 7 + 1;
			lastDay = Math.min(firstDay + 6, today);
			title = `Aug ${firstDay} – ${lastDay}`;
		}
		if (firstDay === today) title = "Today so far";
		return { title, firstDay, lastDay, total: Math.round(value * 1000) };
	});

	function changeOpenColumn(title: string, open: boolean) {
		if (open) setOpenColumn(title);
		else setOpenColumn((current) => (current === title ? null : current));
	}

	function moveFocus(event: KeyboardEvent<HTMLDivElement>) {
		const column = document.activeElement;
		if (event.key === "ArrowLeft") (column?.previousElementSibling as HTMLElement | null)?.focus();
		if (event.key === "ArrowRight") (column?.nextElementSibling as HTMLElement | null)?.focus();
	}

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

	if (expenses.length === 0) {
		return (
			<>
				<header {...stylex.props(styles.header)}>
					<h1 {...stylex.props(styles.title)}>Overview</h1>
					<AddExpenseDialog open={expenseDialogOpen} onOpenChange={setExpenseDialogOpen} />
				</header>
				<div {...stylex.props(page.root, page.fill)}>
					<EmptyState
						illustration="wallet"
						title="No expenses yet"
						copy="Add your first expense and Ledgerly starts tracking where your money goes."
						action={
							<Button size="sm" type="button" onClick={() => setExpenseDialogOpen(true)}>
								<Plus size={16} /> Add expense
							</Button>
						}
					/>
				</div>
			</>
		);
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
						<strong {...stylex.props(styles.tileValue)}>₦428,500</strong>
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
							<Tabs aria-label="Chart interval" value={view} onValueChange={(next) => startView(() => setView(next))}>
								<Tab value="daily">Daily</Tab>
								<Tab value="weekly">Weekly</Tab>
							</Tabs>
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
							<TooltipProvider delay={0}>
								<div
									{...stylex.props(styles.chartColumns)}
									role="group"
									aria-label="Spending by period"
									onKeyDown={moveFocus}
								>
									{columns.map((column, index) => (
										<SpendingColumn
											{...column}
											key={column.title}
											open={openColumn === column.title}
											onOpenChange={(open) => changeOpenColumn(column.title, open)}
											side={index < columns.length / 2 ? "right" : "left"}
											tabIndex={index === columns.length - 1 ? 0 : -1}
										/>
									))}
								</div>
							</TooltipProvider>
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
					<div {...stylex.props(styles.ledger, table.scroller)} role="table" aria-label="Recent expenses">
						<div {...stylex.props(styles.ledgerInner)}>
							<div {...stylex.props(styles.row, table.head)} role="row">
								<span {...stylex.props(styles.headExpense)}>Expense</span>
								<span>Description</span>
								<span>Category</span>
								<span>Date</span>
								<span {...stylex.props(styles.headAmount)}>Amount</span>
							</div>
							{recent.map((item) => (
								<div {...stylex.props(styles.row, table.line)} key={item.name} role="row">
									<CategoryTile category={item.category} />
									<strong {...stylex.props(styles.name)}>{item.name}</strong>
									<span {...stylex.props(styles.detail)}>{item.detail}</span>
									<span {...stylex.props(styles.soft)}>{item.category}</span>
									<span {...stylex.props(styles.soft)}>{item.date}</span>
									<strong {...stylex.props(styles.amount)}>{naira.format(item.amount)}</strong>
								</div>
							))}
						</div>
					</div>
					<ul {...stylex.props(styles.list)} aria-label="Recent expenses">
						{recent.map((item) => (
							<li {...stylex.props(styles.listItem)} key={item.name}>
								<CategoryTile category={item.category} />
								<div {...stylex.props(styles.listText)}>
									<strong {...stylex.props(styles.name)}>{item.name}</strong>
									<span {...stylex.props(styles.listMeta)}>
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
