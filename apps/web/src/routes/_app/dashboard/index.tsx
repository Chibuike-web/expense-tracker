import { Button } from "@expensetracker/ui";
import { createFileRoute } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { Activity, CreditCard, PiggyBank, Plus, Receipt } from "lucide-react";
import { useState, useTransition } from "react";
import { AddExpenseDialog } from "../../../components/add-expense-dialog";
import { PeriodPicker } from "../../../components/period-picker";
import { ShareMeter } from "../../../components/share-meter";
import { categoryDot } from "../../../categories";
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
	button: { flexShrink: 0 },
	strip: {
		borderColor: color.line,
		borderRadius: radius.lg,
		borderStyle: "solid",
		borderWidth: 1,
		display: "grid",
		gridTemplateColumns: {
			default: "repeat(4, 1fr)",
			"@media (max-width: 920px)": "repeat(2, 1fr)",
			"@media (max-width: 560px)": "1fr",
		},
		overflow: "hidden",
	},
	tile: {
		borderLeftColor: color.line,
		borderLeftStyle: "solid",
		borderLeftWidth: { default: 1, ":first-child": 0 },
		display: "flex",
		flexDirection: "column",
		paddingBlock: space.md,
		paddingInline: space.lg,
	},
	tileLabel: {
		color: color.inkFaint,
		fontSize: font.sizeSm,
		lineHeight: font.leadingTight,
		marginBottom: space.xs,
	},
	tileValue: {
		color: color.ink,
		fontSize: font.sizeXl,
		fontVariantNumeric: "tabular-nums",
		fontWeight: font.weightSemibold,
		lineHeight: font.leadingTight,
	},
	tileFoot: {
		alignItems: "center",
		color: color.inkFaint,
		display: "flex",
		fontSize: font.sizeSm,
		gap: space.sm,
		justifyContent: "space-between",
		marginTop: space.xs,
	},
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
	cardHeader: {
		alignItems: "flex-start",
		display: "flex",
		gap: space.md,
		justifyContent: "space-between",
	},
	cardTitle: {
		color: color.ink,
		fontSize: font.sizeBase,
		fontWeight: font.weightSemibold,
	},
	cardSubtitle: {
		color: color.inkFaint,
		fontSize: font.sizeSm,
		marginTop: space.xxs,
	},
	spendTotal: {
		color: color.ink,
		fontSize: font.sizeXl,
		fontVariantNumeric: "tabular-nums",
		fontWeight: font.weightSemibold,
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
		fontSize: font.sizeSm,
		fontWeight: font.weightMedium,
		height: size.controlSm,
		paddingInline: space.sm,
	},
	tabActive: {
		backgroundColor: color.surface,
		boxShadow: "0 1px 2px rgb(16 17 20 / 8%)",
		color: color.ink,
	},
	pending: { opacity: 0.6, transition: `opacity ${motion.fast}` },
	chart: { display: "block", height: "auto", marginTop: space.md, overflow: "visible", width: "100%" },
	chartBar: { fill: color.accent },
	chartHatch: { stroke: color.surface, strokeWidth: 2 },
	chartBreak: { fill: color.surface },
	chartBaseline: { stroke: color.line },
	chartGrid: { stroke: color.lineSoft },
	chartLabel: { fill: color.inkFaint, fontSize: 12 },
	chartPeak: { fill: color.inkSoft, fontSize: 12, fontWeight: 600 },
	chartToday: { fill: color.accent, fontSize: 12, fontWeight: 600 },
	split: { display: "flex", gap: 4, height: 28, marginTop: space.md },
	splitPart: { borderRadius: radius.sm },
	legend: {
		display: "flex",
		flexDirection: "column",
		gap: space.sm,
		marginTop: space.lg,
	},
	legendRow: {
		alignItems: "center",
		display: "grid",
		gap: space.xs,
		gridTemplateColumns: "10px 1fr auto 40px",
	},
	legendDot: { borderRadius: radius.full, height: 8, width: 8 },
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
	recent: { marginTop: space.xl },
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
	ledgerInner: { minWidth: 780 },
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
		color: color.inkFaint,
		display: "flex",
		fontSize: font.sizeSm,
		gap: space.xs,
	},
	row: {
		alignItems: "center",
		columnGap: space.md,
		display: "grid",
		gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.2fr) 80px 120px 152px 112px",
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

const dailySpend = [12, 8, 18, 14, 8, 15, 15, 14, 8.5, 47.5, 12, 180, 18, 20, 38.5];
const weeklySpend = [90, 300, 38.5];

const categorySpend = [
	{ label: "Housing", amount: 180000, percent: 42, dot: categoryDot.purple },
	{ label: "Food", amount: 96000, percent: 22, dot: categoryDot.green },
	{ label: "Transport", amount: 65000, percent: 15, dot: categoryDot.amber },
	{ label: "Utilities", amount: 47500, percent: 11, dot: categoryDot.blue },
	{ label: "Lifestyle", amount: 40000, percent: 9, dot: categoryDot.pink },
];

const recent = [
	{ name: "Green Basket Market", detail: "Weekly groceries", date: "Aug 15", category: "Food", dot: categoryDot.green, amount: "₦38,500", share: 9 },
	{ name: "Northside Fuel", detail: "Fuel top-up", date: "Aug 14", category: "Transport", dot: categoryDot.amber, amount: "₦24,000", share: 5.6 },
	{ name: "Lekki Cinema", detail: "Movie night", date: "Aug 13", category: "Lifestyle", dot: categoryDot.pink, amount: "₦12,000", share: 2.8 },
	{ name: "Urban Apartments", detail: "August rent", date: "Aug 12", category: "Housing", dot: categoryDot.purple, amount: "₦180,000", share: 42 },
	{ name: "Lagos Power Co.", detail: "Prepaid electricity", date: "Aug 10", category: "Utilities", dot: categoryDot.blue, amount: "₦47,500", share: 11.1 },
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

	const values = view === "daily" ? dailySpend : weeklySpend;
	const cap = view === "daily" ? 60 : Math.max(...values);
	const slot = 760 / values.length;
	const barWidth = view === "daily" ? 38 : 120;
	const peak = Math.max(...values);

	return (
		<div {...stylex.props(page.root)}>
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

			<section {...stylex.props(styles.strip)} aria-label="Key figures">
				<div {...stylex.props(styles.tile)}>
					<span {...stylex.props(styles.tileLabel)}>Spent</span>
					<strong {...stylex.props(styles.tileValue)}>₦428,500</strong>
					<span {...stylex.props(styles.tileFoot)}>
						<span {...stylex.props(styles.tilePositive)}>↘ 8.4% vs. July</span>
						<Receipt size={15} />
					</span>
				</div>
				<div {...stylex.props(styles.tile)}>
					<span {...stylex.props(styles.tileLabel)}>Remaining</span>
					<strong {...stylex.props(styles.tileValue)}>₦221,500</strong>
					<span {...stylex.props(styles.tileFoot)}>
						34% of budget
						<PiggyBank size={15} />
					</span>
				</div>
				<div {...stylex.props(styles.tile)}>
					<span {...stylex.props(styles.tileLabel)}>Daily average</span>
					<strong {...stylex.props(styles.tileValue)}>₦28,567</strong>
					<span {...stylex.props(styles.tileFoot)}>
						Across 15 days
						<Activity size={15} />
					</span>
				</div>
				<div {...stylex.props(styles.tile)}>
					<span {...stylex.props(styles.tileLabel)}>Transactions</span>
					<strong {...stylex.props(styles.tileValue)}>24</strong>
					<span {...stylex.props(styles.tileFoot)}>
						6 this week
						<CreditCard size={15} />
					</span>
				</div>
			</section>

			<section {...stylex.props(styles.columns)}>
				<article {...stylex.props(styles.card)} aria-labelledby="spending-title">
					<div {...stylex.props(styles.cardHeader)}>
						<div>
							<h2 {...stylex.props(styles.cardTitle)} id="spending-title">
								Spending
							</h2>
							<p {...stylex.props(styles.cardSubtitle)}>
								<strong {...stylex.props(styles.spendTotal)}>₦428,500</strong>
								&nbsp; this month · ₦28,567 a day
							</p>
						</div>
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

					<svg {...stylex.props(styles.chart, isPending && styles.pending)} viewBox="0 0 760 200" role="img" aria-label="Spending per day this month">
						<defs>
							<pattern id="spend-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
								<line {...stylex.props(styles.chartHatch)} x1="0" y1="0" x2="0" y2="5" />
							</pattern>
						</defs>
						<line {...stylex.props(styles.chartBaseline)} x1="0" x2="760" y1="180" y2="180" />
						<line {...stylex.props(styles.chartGrid)} x1="0" x2="760" y1="100" y2="100" />
						<line {...stylex.props(styles.chartGrid)} x1="0" x2="760" y1="20" y2="20" />
						<text {...stylex.props(styles.chartLabel)} x="0" y="96">
							₦{Math.round(cap / 2)}k
						</text>
						<text {...stylex.props(styles.chartLabel)} x="0" y="16">
							₦{Math.round(cap)}k
						</text>
						{values.map((value, index) => {
							const height = (Math.min(value, cap) / cap) * 160;
							const x = index * slot + (slot - barWidth) / 2;
							const y = 180 - height;
							const clipped = value > cap;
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
											<text {...stylex.props(styles.chartPeak)} x={x + barWidth / 2} y={y - 6} textAnchor="middle">
												₦{peak}k
											</text>
										</>
									)}
								</g>
							);
						})}
						<text {...stylex.props(styles.chartLabel)} x="0" y="198">
							Aug 1
						</text>
						<text
							{...stylex.props(styles.chartToday)}
							x={(values.length - 1) * slot + slot / 2}
							y="198"
							textAnchor="middle"
						>
							Today
						</text>
					</svg>
				</article>

				<article {...stylex.props(styles.card)}>
					<h2 {...stylex.props(styles.cardTitle)}>By category</h2>
					<p {...stylex.props(styles.cardSubtitle)}>Where this month's money went</p>
					<div {...stylex.props(styles.split)} aria-hidden="true">
						{categorySpend.map((item) => (
							<i
								{...stylex.props(styles.splitPart, item.dot)}
								key={item.label}
								style={{ flex: item.amount }}
							/>
						))}
					</div>
					<div {...stylex.props(styles.legend)}>
						{categorySpend.map((item) => (
							<div {...stylex.props(styles.legendRow)} key={item.label}>
								<span {...stylex.props(styles.legendDot, item.dot)} />
								<span {...stylex.props(styles.legendLabel)}>{item.label}</span>
								<strong {...stylex.props(styles.legendAmount)}>{naira.format(item.amount)}</strong>
								<span {...stylex.props(styles.legendPercent)}>{item.percent}%</span>
							</div>
						))}
					</div>
				</article>
			</section>

			<section {...stylex.props(styles.recent)}>
				<h2 {...stylex.props(styles.cardTitle)}>Recent expenses</h2>
				<div {...stylex.props(styles.ledger)} role="table" aria-label="Recent expenses">
					<div {...stylex.props(styles.ledgerInner)}>
						<div {...stylex.props(styles.row, styles.head)} role="row">
							<span>Expense</span>
							<span>Description</span>
							<span>Date</span>
							<span>Category</span>
							<span>Share of total</span>
							<span {...stylex.props(styles.amount)}>Amount</span>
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
								<ShareMeter share={item.share} />
								<strong {...stylex.props(styles.amount)}>{item.amount}</strong>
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
							<strong {...stylex.props(styles.amount)}>{item.amount}</strong>
						</li>
					))}
				</ul>
			</section>
		</div>
	);
}
