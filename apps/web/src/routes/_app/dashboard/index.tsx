import { Button } from "@expensetracker/ui";
import { Link, createFileRoute } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { Activity, ArrowRight, ChartNoAxesColumnIncreasing, CircleCheck, CreditCard, Fuel, Gauge, House, PiggyBank, Plus, Receipt, ShoppingBasket, TrendingDown, TrendingUp, Zap } from "lucide-react";
import { useState } from "react";
import { AddExpenseDialog } from "../../../components/add-expense-dialog";
import { Banner } from "../../../components/banner";
import { PeriodPicker } from "../../../components/period-picker";
import { type DateRange, type Period, periodRange } from "../../../utils/date-ranges";
import { avatar, btn, page, panel, tag } from "../../../ui-styles";
import { color, font, motion, radius, size, space } from "../../../tokens.stylex";

const styles = stylex.create({
	header: {
		alignItems: { default: "flex-end", "@container (max-width: 800px)": "flex-start" },
		display: "flex",
		flexDirection: { default: "row", "@container (max-width: 800px)": "column" },
		gap: { default: space.xl, "@container (max-width: 800px)": space.xs },
		justifyContent: "space-between",
		marginBottom: space.lg,
	},
	title: {
		color: color.ink,
		fontSize: font.sizeXl,
		fontWeight: font.weightSemibold,
		lineHeight: font.leadingTight,
	},
	subtitle: {
		color: color.inkSoft,
		fontSize: font.sizeBase,
		lineHeight: font.leadingNormal,
		marginTop: space.xxs,
	},
	actions: {
		alignItems: { default: "center", "@container (max-width: 560px)": "stretch" },
		display: "flex",
		flexDirection: { default: "row", "@container (max-width: 560px)": "column" },
		gap: space.xs,
		justifyContent: { default: "flex-end", "@container (max-width: 800px)": "flex-start" },
		maxWidth: "100%",
		width: { default: "max-content", "@container (max-width: 560px)": "100%" },
	},

	button: { flexShrink: 0 },
	statGrid: {
		display: "grid",
		gridTemplateColumns: {
			default: "repeat(4, 1fr)",
			"@media (max-width: 920px)": "repeat(2, 1fr)",
			"@media (max-width: 560px)": "1fr",
		},
		marginBottom: space.md,
		overflow: "hidden",
	},
	stat: {
		borderLeftColor: color.line,
		borderLeftStyle: "solid",
		borderLeftWidth: 1,
		borderTopColor: color.line,
		borderTopStyle: "solid",
		borderTopWidth: 1,
		marginLeft: -1,
		marginTop: -1,
		paddingBlock: space.md,
		paddingInline: space.lg,
	},
	statLabel: {
		alignItems: "center",
		color: color.inkFaint,
		display: "flex",
		fontSize: font.sizeSm,
		gap: space.xxs,
		marginBottom: space.xs,
	},
	statValue: {
		color: color.ink,
		display: "block",
		fontSize: font.sizeXl,
		fontVariantNumeric: "tabular-nums",
		fontWeight: font.weightSemibold,
	},
	statFoot: {
		alignItems: "center",
		color: color.inkFaint,
		display: "inline-flex",
		fontSize: font.sizeSm,
		gap: space.xxs,
		minWidth: 0,
	},
	// The foot text and the tile glyph share a baseline row so the icon
	// pins to the bottom-right corner of every tile, whatever the copy length.
	statFootRow: {
		alignItems: "center",
		display: "flex",
		gap: space.sm,
		justifyContent: "space-between",
		marginTop: space.xs,
	},
	statIcon: {
		color: color.inkFaint,
		display: "inline-flex",
		flex: "0 0 auto",
	},
	positive: { color: color.positive },
	columns: {
		alignItems: "start",
		display: "grid",
		gap: space.md,
		gridTemplateColumns: {
			default: "minmax(0, 1.7fr) minmax(268px, .7fr)",
			"@media (max-width: 1020px)": "1fr",
		},
	},
	chartPanel: { marginBottom: space.md, overflow: "hidden", padding: space.lg },
	legend: {
		alignItems: "center",
		color: color.inkFaint,
		display: "flex",
		flexWrap: "wrap",
		fontSize: font.sizeSm,
		gap: space.md,
		marginTop: space.md,
	},
	legendItem: { alignItems: "center", display: "inline-flex", gap: space.xxs },
	legendDot: {
		backgroundColor: color.accent,
		borderRadius: radius.full,
		display: "inline-block",
		height: 6,
		width: 6,
	},
	legendLine: {
		borderTopColor: color.lineStrong,
		borderTopStyle: "dashed",
		borderTopWidth: 1,
		display: "inline-block",
		width: 13,
	},
	legendToday: { color: color.accent, fontWeight: font.weightMedium, marginLeft: "auto" },
	chartSvg: {
		display: "block",
		height: { default: 168, "@media (max-width: 720px)": 140 },
		marginTop: space.sm,
		overflow: "visible",
		width: "100%",
	},
	gridLine: { stroke: color.lineSoft, strokeWidth: 1 },
	paceLine: {
		fill: "none",
		stroke: color.lineStrong,
		strokeDasharray: "5 6",
		strokeWidth: 1.2,
		vectorEffect: "non-scaling-stroke",
	},
	area: { fill: "url(#spend-fill)" },
	areaStop: { stopColor: color.accent },
	line: {
		fill: "none",
		stroke: color.accent,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: 2.2,
		vectorEffect: "non-scaling-stroke",
	},
	todayMarker: {
		stroke: color.lineStrong,
		strokeDasharray: "3 5",
		strokeWidth: 1,
		vectorEffect: "non-scaling-stroke",
	},
	dot: {
		fill: color.surface,
		stroke: color.accent,
		strokeWidth: 2.2,
		vectorEffect: "non-scaling-stroke",
	},
	axis: {
		borderTopColor: color.line,
		borderTopStyle: "solid",
		borderTopWidth: 1,
		color: color.inkFaint,
		display: "flex",
		fontSize: font.sizeXs,
		justifyContent: "space-between",
		marginInline: `calc(${space.lg} * -1)`,
		marginTop: space.sm,
		paddingBlockStart: space.sm,
		paddingInline: space.lg,
	},
	list: {
		borderTopColor: color.line,
		borderTopStyle: "solid",
		borderTopWidth: 1,
	},
	row: {
		alignItems: "center",
		backgroundColor: { default: color.surface, ":hover": color.surfaceHover },
		borderBottomColor: color.line,
		borderBottomStyle: "solid",
		borderBottomWidth: { default: 1, ":last-child": 0 },
		display: "grid",
		gap: space.sm,
		gridTemplateColumns: {
			default: "32px minmax(140px, 1fr) auto 104px",
			"@media (max-width: 560px)": "32px minmax(0, 1fr) auto",
		},
		minHeight: 62,
		paddingInline: { default: space.lg, "@media (max-width: 560px)": space.md },
		transition: `background-color ${motion.fast}`,
	},
	rowIdentity: { display: "flex", flexDirection: "column", gap: space.xxxs, minWidth: 0 },
	rowName: {
		color: color.ink,
		fontSize: font.sizeBase,
		fontWeight: font.weightMedium,
		overflow: "hidden",
		textOverflow: "ellipsis",
		whiteSpace: "nowrap",
	},
	rowMeta: {
		color: color.inkFaint,
		fontSize: font.sizeSm,
		overflow: "hidden",
		textOverflow: "ellipsis",
		whiteSpace: "nowrap",
	},
	rowTag: { display: { default: "inline-flex", "@media (max-width: 560px)": "none" } },
	rowAmount: {
		color: color.ink,
		fontSize: font.sizeBase,
		fontVariantNumeric: "tabular-nums",
		fontWeight: font.weightSemibold,
		textAlign: "right",
		whiteSpace: "nowrap",
	},
	rail: { display: "flex", flexDirection: "column", gap: space.md },
	categoryList: {
		display: "flex",
		flexDirection: "column",
		gap: space.md,
		marginTop: space.lg,
	},
	categoryRow: {
		columnGap: space.sm,
		display: "grid",
		gridTemplateColumns: "1fr auto",
		rowGap: space.xs,
	},
	categoryMeta: {
		alignItems: "center",
		display: "flex",
		gap: space.sm,
		gridColumn: "1 / -1",
		justifyContent: "space-between",
	},
	categoryLabel: {
		alignItems: "center",
		color: color.inkSoft,
		display: "inline-flex",
		fontSize: font.sizeBase,
		gap: space.xs,
	},
	categoryAmount: {
		color: color.ink,
		fontSize: font.sizeBase,
		fontVariantNumeric: "tabular-nums",
		fontWeight: font.weightSemibold,
	},
	track: {
		alignSelf: "center",
		backgroundColor: color.surfaceMuted,
		borderRadius: radius.full,
		height: 6,
		overflow: "hidden",
	},
	fill: { borderRadius: radius.full, display: "block", height: "100%" },
	fillHousing: { backgroundColor: color.tagPurple, width: "84%" },
	fillFood: { backgroundColor: color.tagGreen, width: "44%" },
	fillTransport: { backgroundColor: color.tagAmber, width: "30%" },
	fillUtilities: { backgroundColor: color.tagBlue, width: "22%" },
	percent: {
		color: color.inkFaint,
		fontSize: font.sizeSm,
		fontVariantNumeric: "tabular-nums",
		textAlign: "right",
		width: size.controlMd,
	},
	pacePanel: { alignItems: "flex-start", display: "flex", gap: space.sm, padding: space.md },
	paceIcon: {
		alignItems: "center",
		backgroundColor: color.warningSoft,
		borderRadius: radius.md,
		color: color.warning,
		display: "inline-flex",
		flex: `0 0 ${size.controlMd}`,
		height: size.controlMd,
		justifyContent: "center",
	},
	paceTitle: {
		color: color.ink,
		display: "block",
		fontSize: font.sizeBase,
		fontWeight: font.weightSemibold,
	},
	paceText: {
		color: color.inkSoft,
		fontSize: font.sizeSm,
		lineHeight: font.leadingNormal,
		marginTop: space.xxs,
	},
});

export const Route = createFileRoute("/_app/dashboard/")({
	component: Dashboard,
});

const recent = [
	{
		name: "Green Basket Market",
		meta: "Weekly groceries · Today, 10:42",
		amount: "−₦38,500",
		category: "Food",
		tone: tag.green,
		mark: avatar.green,
		icon: <ShoppingBasket size={15} />,
	},
	{
		name: "Northside Fuel",
		meta: "Fuel top-up · Yesterday, 17:18",
		amount: "−₦24,000",
		category: "Transport",
		tone: tag.amber,
		mark: avatar.amber,
		icon: <Fuel size={15} />,
	},
	{
		name: "Urban Apartments",
		meta: "August rent · Aug 12",
		amount: "−₦180,000",
		category: "Housing",
		tone: tag.purple,
		mark: avatar.purple,
		icon: <House size={15} />,
	},
	{
		name: "Lagos Power Co.",
		meta: "Prepaid electricity · Aug 10",
		amount: "−₦47,500",
		category: "Utilities",
		tone: tag.blue,
		mark: avatar.blue,
		icon: <Zap size={15} />,
	},
	{
		name: "The Daily Grind",
		meta: "Coffee and breakfast · Aug 09",
		amount: "−₦8,500",
		category: "Food",
		tone: tag.green,
		mark: avatar.pink,
		icon: <ShoppingBasket size={15} />,
	},
];

type Selection = { period: Period | "custom"; range: DateRange };

function Dashboard() {
	const [selection, setSelection] = useState<Selection>({
		period: "this-month",
		range: periodRange("this-month"),
	});
	const [expenseDialogOpen, setExpenseDialogOpen] = useState(false);

	return (
		<div {...stylex.props(page.root)}>
			<header {...stylex.props(styles.header)}>
				<div>
					<h1 {...stylex.props(styles.title)}>Overview</h1>
					<p {...stylex.props(styles.subtitle)}>Your spending position for August 2026.</p>
				</div>
				<div {...stylex.props(styles.actions)}>
					<PeriodPicker
						value={selection.period}
						range={selection.range}
						onPeriodChange={(period) => setSelection({ period, range: periodRange(period) })}
						onRangeApply={(range) => setSelection({ period: "custom", range })}
					/>
					<Button size="sm" sx={styles.button} onClick={() => setExpenseDialogOpen(true)}>
						<Plus size={16} />
						Add expense
					</Button>
					<AddExpenseDialog open={expenseDialogOpen} onOpenChange={setExpenseDialogOpen} />
				</div>
			</header>

			<Banner
				label="Spent this month"
				amount="₦428,500"
				description="₦221,500 left of your ₦650,000 budget with 16 days to go."
				pillRows={[
					[
						{
							icon: <ShoppingBasket size={16} />,
							tone: "green",
							label: "Groceries logged 12 minutes ago",
						},
						{ icon: <House size={16} />, tone: "purple", label: "Rent cleared for August" },
					],
					[
						{
							icon: <TrendingUp size={16} />,
							tone: "green",
							label: "You spent ₦96,950 across 14 entries",
						},
						{ icon: <CircleCheck size={16} />, tone: "blue", label: "Spending 8.4% below July" },
					],
				]}
			/>

			<section {...stylex.props(panel.base, styles.statGrid)} aria-label="Key figures">
				<div {...stylex.props(styles.stat)}>
					<span {...stylex.props(styles.statLabel)}>Spent</span>
					<strong {...stylex.props(styles.statValue)}>₦428,500</strong>
					<div {...stylex.props(styles.statFootRow)}>
						<span {...stylex.props(styles.statFoot, styles.positive)}>
							<TrendingDown size={13} /> 8.4% vs. July
						</span>
						<span {...stylex.props(styles.statIcon)} aria-hidden="true">
							<Receipt size={15} />
						</span>
					</div>
				</div>
				<div {...stylex.props(styles.stat)}>
					<span {...stylex.props(styles.statLabel)}>Remaining</span>
					<strong {...stylex.props(styles.statValue)}>₦221,500</strong>
					<div {...stylex.props(styles.statFootRow)}>
						<span {...stylex.props(styles.statFoot)}>34% of budget</span>
						<span {...stylex.props(styles.statIcon)} aria-hidden="true">
							<PiggyBank size={15} />
						</span>
					</div>
				</div>
				<div {...stylex.props(styles.stat)}>
					<span {...stylex.props(styles.statLabel)}>Daily average</span>
					<strong {...stylex.props(styles.statValue)}>₦28,567</strong>
					<div {...stylex.props(styles.statFootRow)}>
						<span {...stylex.props(styles.statFoot)}>Across 15 days</span>
						<span {...stylex.props(styles.statIcon)} aria-hidden="true">
							<Activity size={15} />
						</span>
					</div>
				</div>
				<div {...stylex.props(styles.stat)}>
					<span {...stylex.props(styles.statLabel)}>Transactions</span>
					<strong {...stylex.props(styles.statValue)}>24</strong>
					<div {...stylex.props(styles.statFootRow)}>
						<span {...stylex.props(styles.statFoot)}>6 this week</span>
						<span {...stylex.props(styles.statIcon)} aria-hidden="true">
							<CreditCard size={15} />
						</span>
					</div>
				</div>
			</section>

			<section {...stylex.props(styles.columns)}>
				<div>
					<article {...stylex.props(panel.base, styles.chartPanel)} aria-labelledby="runway-title">
						<div {...stylex.props(panel.heading)}>
							<div>
								<span {...stylex.props(panel.kicker)}>Month overview</span>
								<h2 {...stylex.props(panel.title)} id="runway-title">
									Spend runway
								</h2>
							</div>
							<span {...stylex.props(tag.base, tag.pill, tag.positive)}>
								<CircleCheck size={13} /> On track
							</span>
						</div>

						<div {...stylex.props(styles.legend)}>
							<span {...stylex.props(styles.legendItem)}>
								<i {...stylex.props(styles.legendDot)} />
								Actual spend
							</span>
							<span {...stylex.props(styles.legendItem)}>
								<i {...stylex.props(styles.legendLine)} />
								Budget pace
							</span>
							<span {...stylex.props(styles.legendToday)}>Today · Aug 15</span>
						</div>

						<svg
							{...stylex.props(styles.chartSvg)}
							aria-label="Cumulative spending compared with the monthly budget pace"
							preserveAspectRatio="none"
							role="img"
							viewBox="0 0 760 168"
						>
							<defs>
								<linearGradient id="spend-fill" x1="0" x2="0" y1="0" y2="1">
									<stop {...stylex.props(styles.areaStop)} offset="0%" stopOpacity="0.18" />
									<stop {...stylex.props(styles.areaStop)} offset="100%" stopOpacity="0" />
								</linearGradient>
							</defs>
							<line {...stylex.props(styles.gridLine)} x1="0" x2="760" y1="22" y2="22" />
							<line {...stylex.props(styles.gridLine)} x1="0" x2="760" y1="75" y2="75" />
							<line {...stylex.props(styles.gridLine)} x1="0" x2="760" y1="128" y2="128" />
							<path {...stylex.props(styles.paceLine)} d="M0 150 L760 22" />
							<path
								{...stylex.props(styles.area)}
								d="M0 151 C54 148 83 140 122 132 C176 121 193 107 244 105 C296 102 321 88 366 83 C416 77 448 60 500 63 C542 65 568 50 607 45 L607 158 L0 158 Z"
							/>
							<path
								{...stylex.props(styles.line)}
								d="M0 151 C54 148 83 140 122 132 C176 121 193 107 244 105 C296 102 321 88 366 83 C416 77 448 60 500 63 C542 65 568 50 607 45"
							/>
							<line {...stylex.props(styles.todayMarker)} x1="607" x2="607" y1="18" y2="158" />
							<circle {...stylex.props(styles.dot)} cx="607" cy="45" r="4" />
						</svg>
						<div {...stylex.props(styles.axis)}>
							<span>Aug 1</span>
							<span>Aug 8</span>
							<span>Aug 15</span>
							<span>Aug 22</span>
							<span>Aug 31</span>
						</div>
					</article>

					<article {...stylex.props(panel.base, panel.flush)}>
						<div {...stylex.props(panel.heading, panel.headingInset)}>
							<div>
								<span {...stylex.props(panel.kicker)}>Ledger</span>
								<h2 {...stylex.props(panel.title)}>Recent transactions</h2>
							</div>
							<Link {...stylex.props(btn.link)} search={{ page: 1 }} to="/expenses">
								View all <ArrowRight size={14} />
							</Link>
						</div>
						<div {...stylex.props(styles.list)}>
							{recent.map((item) => (
								<div {...stylex.props(styles.row)} key={item.name}>
									<span {...stylex.props(avatar.base, item.mark)}>{item.icon}</span>
									<span {...stylex.props(styles.rowIdentity)}>
										<strong {...stylex.props(styles.rowName)}>{item.name}</strong>
										<small {...stylex.props(styles.rowMeta)}>{item.meta}</small>
									</span>
									<span {...stylex.props(tag.base, item.tone, styles.rowTag)}>{item.category}</span>
									<strong {...stylex.props(styles.rowAmount)}>{item.amount}</strong>
								</div>
							))}
						</div>
					</article>
				</div>

				<div {...stylex.props(styles.rail)}>
					<article {...stylex.props(panel.base, panel.padded)}>
						<div {...stylex.props(panel.heading)}>
							<div>
								<span {...stylex.props(panel.kicker)}>Distribution</span>
								<h2 {...stylex.props(panel.title)}>Spend by category</h2>
							</div>
							<Button variant="ghost" size="icon" aria-label="View category insights" type="button">
								<ChartNoAxesColumnIncreasing size={15} />
							</Button>
						</div>
						<div {...stylex.props(styles.categoryList)}>
							<CategoryRow
								amount="₦180,000"
								fill={styles.fillHousing}
								label="Housing"
								percent="42%"
							/>
							<CategoryRow amount="₦96,000" fill={styles.fillFood} label="Food" percent="22%" />
							<CategoryRow
								amount="₦65,000"
								fill={styles.fillTransport}
								label="Transport"
								percent="15%"
							/>
							<CategoryRow
								amount="₦47,500"
								fill={styles.fillUtilities}
								label="Utilities"
								percent="11%"
							/>
						</div>
					</article>

					<article {...stylex.props(panel.base, styles.pacePanel)}>
						<span {...stylex.props(styles.paceIcon)}>
							<Gauge size={16} />
						</span>
						<div>
							<strong {...stylex.props(styles.paceTitle)}>Budget pace</strong>
							<p {...stylex.props(styles.paceText)}>
								You have used 66% of the budget with 16 days remaining.
							</p>
						</div>
					</article>
				</div>
			</section>
		</div>
	);
}

type CategoryRowProps = {
	amount: string;
	fill: stylex.StyleXStyles;
	label: string;
	percent: string;
};

function CategoryRow({ amount, fill, label, percent }: CategoryRowProps) {
	return (
		<div {...stylex.props(styles.categoryRow)}>
			<div {...stylex.props(styles.categoryMeta)}>
				<span {...stylex.props(styles.categoryLabel)}>{label}</span>
				<strong {...stylex.props(styles.categoryAmount)}>{amount}</strong>
			</div>
			<div {...stylex.props(styles.track)}>
				<span {...stylex.props(styles.fill, fill)} />
			</div>
			<span {...stylex.props(styles.percent)}>{percent}</span>
		</div>
	);
}
