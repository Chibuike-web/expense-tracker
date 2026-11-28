import { Button } from "@expensetracker/ui";
import { Link, createFileRoute } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { useState } from "react";
import { Calendar, ChevronDown, ChevronLeft, ChevronRight, ChevronsUpDown, CreditCard, Download, Fuel, House, ListFilter, MoreHorizontal, Plus, Search, ShoppingBasket, TrendingDown, Utensils, Zap } from "lucide-react";
import { AddExpenseDialog } from "../../../components/add-expense-dialog";
import { avatar, field, page, panel, table, tag } from "../../../ui-styles";
import { color, font, motion, radius, size, space } from "../../../tokens.stylex";

const styles = stylex.create({
	header: {
		display: "flex",
		alignItems: { default: "flex-end", "@container (max-width: 800px)": "flex-start" },
		flexDirection: { default: "row", "@container (max-width: 800px)": "column" },
		gap: { default: space.xl, "@container (max-width: 800px)": space.md },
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
		alignItems: "center",
		display: "flex",
		flexWrap: "wrap",
		gap: space.xs,
		justifyContent: { default: "flex-end", "@media (max-width: 720px)": "flex-start" },
		width: { default: null, "@media (max-width: 720px)": "100%" },
	},
	summaryGrid: {
		display: "grid",
		gridTemplateColumns: {
			default: "repeat(3, 1fr)",
			"@media (max-width: 720px)": "1fr",
		},
		marginBottom: space.md,
		overflow: "hidden",
	},
	summaryItem: {
		borderBottomColor: color.line,
		borderBottomStyle: "solid",
		borderBottomWidth: { default: 0, "@media (max-width: 720px)": { default: 1, ":last-child": 0 } },
		borderRightColor: color.line,
		borderRightStyle: "solid",
		borderRightWidth: { default: 1, ":last-child": 0, "@media (max-width: 720px)": 0 },
		paddingBlock: space.md,
		paddingInline: space.lg,
	},
	summaryLabel: {
		color: color.inkFaint,
		display: "block",
		fontSize: font.sizeSm,
		marginBottom: space.xs,
	},
	summaryValue: {
		color: color.ink,
		display: "block",
		fontSize: font.sizeXl,
		fontVariantNumeric: "tabular-nums",
		fontWeight: font.weightSemibold,
	},
	summaryFoot: {
		alignItems: "center",
		color: color.inkFaint,
		display: "inline-flex",
		fontSize: font.sizeSm,
		gap: space.xxs,
		marginTop: space.xs,
	},
	positive: { color: color.positive },
	toolbar: {
		alignItems: { default: "center", "@media (max-width: 920px)": "stretch" },
		display: "flex",
		flexDirection: { default: "row", "@media (max-width: 920px)": "column" },
		gap: { default: space.md, "@media (max-width: 920px)": space.sm },
		justifyContent: "space-between",
		paddingBlock: space.sm,
		paddingInline: { default: space.lg, "@media (max-width: 720px)": space.md },
	},
	tabs: { alignItems: "center", display: "flex", gap: space.xxs, overflowX: "auto" },
	tab: {
		backgroundColor: { default: "transparent", ":hover": color.surfaceMuted },
		borderColor: { default: "transparent", ":hover": color.line },
		borderRadius: radius.full,
		borderStyle: "solid",
		borderWidth: 1,
		color: { default: color.inkFaint, ":hover": color.ink },
		cursor: "pointer",
		fontSize: font.sizeBase,
		fontWeight: font.weightMedium,
		minHeight: 30,
		paddingInline: space.sm,
		transition: `background-color ${motion.fast}, border-color ${motion.fast}, color ${motion.fast}`,
		whiteSpace: "nowrap",
	},
	tabActive: {
		backgroundColor: color.accentSoft,
		borderColor: color.accentBorder,
		color: color.accentInk,
	},
	filters: {
		alignItems: { default: "center", "@media (max-width: 720px)": "stretch" },
		display: "flex",
		flexDirection: { default: "row", "@media (max-width: 720px)": "column" },
		gap: space.xs,
	},
	tableIdentitySub: { minWidth: 0 },
	methodCell: {
		alignItems: "center",
		color: color.inkSoft,
		display: "inline-flex",
		gap: space.xs,
		whiteSpace: "nowrap",
	},
	personCell: { alignItems: "center", color: color.inkSoft, display: "flex", gap: space.xs },
	personAvatar: { flex: "0 0 26px", height: 26, width: 26 },
	pagination: { alignItems: "center", display: "flex", gap: space.xxs },
	pageButton: {
		alignItems: "center",
		backgroundColor: { default: color.surface, ":hover": color.surfaceHover },
		borderColor: color.line,
		borderRadius: radius.sm,
		borderStyle: "solid",
		borderWidth: 1,
		color: color.inkSoft,
		cursor: "pointer",
		display: "inline-flex",
		fontSize: font.sizeSm,
		fontWeight: font.weightRegular,
		fontVariantNumeric: "tabular-nums",
		justifyContent: "center",
		transition: `background-color ${motion.fast}, border-color ${motion.fast}, color ${motion.fast}`,
	},
	pageNumber: {
		minHeight: size.controlSm,
		minWidth: size.controlSm,
		paddingInline: space.insetXs,
	},
	pageButtonDisabled: {
		backgroundColor: color.surface,
		color: color.lineStrong,
		cursor: "not-allowed",
		":disabled": { opacity: 1 },
	},
	pageButtonCurrent: {
		backgroundColor: color.accent,
		borderColor: color.accent,
		color: color.onAccent,
	},
	empty: {
		alignItems: "center",
		borderTopColor: color.line,
		borderTopStyle: "solid",
		borderTopWidth: 1,
		display: "flex",
		flexDirection: "column",
		gap: space.xs,
		paddingBlock: space.xxl,
		textAlign: "center",
	},
	emptyTitle: { color: color.ink, fontSize: font.sizeBase, fontWeight: font.weightSemibold },
	emptyCopy: { color: color.inkFaint, fontSize: font.sizeBase },
});

type Expense = {
	id: number;
	merchant: string;
	description: string;
	category: "Food" | "Transport" | "Housing" | "Utilities";
	method: string;
	spentAt: string;
	relative: string;
	amount: number;
	icon: React.ReactNode;
	mark: stylex.StyleXStyles;
};

const categoryTone = {
	Food: tag.green,
	Transport: tag.amber,
	Housing: tag.purple,
	Utilities: tag.blue,
} as const;

const expenses: Expense[] = [
	{
		id: 1,
		merchant: "Green Basket Market",
		description: "Weekly groceries",
		category: "Food",
		method: "Personal card",
		spentAt: "Aug 15, 2026",
		relative: "Just now",
		amount: 38500,
		icon: <ShoppingBasket size={15} />,
		mark: avatar.green,
	},
	{
		id: 2,
		merchant: "Northside Fuel",
		description: "Fuel top-up",
		category: "Transport",
		method: "Personal card",
		spentAt: "Aug 14, 2026",
		relative: "1d ago",
		amount: 24000,
		icon: <Fuel size={15} />,
		mark: avatar.amber,
	},
	{
		id: 3,
		merchant: "Urban Apartments",
		description: "August rent",
		category: "Housing",
		method: "Bank transfer",
		spentAt: "Aug 12, 2026",
		relative: "3d ago",
		amount: 180000,
		icon: <House size={15} />,
		mark: avatar.purple,
	},
	{
		id: 4,
		merchant: "Lagos Power Co.",
		description: "Prepaid electricity",
		category: "Utilities",
		method: "Bank transfer",
		spentAt: "Aug 10, 2026",
		relative: "5d ago",
		amount: 47500,
		icon: <Zap size={15} />,
		mark: avatar.blue,
	},
	{
		id: 5,
		merchant: "The Daily Grind",
		description: "Coffee and breakfast",
		category: "Food",
		method: "Personal card",
		spentAt: "Aug 09, 2026",
		relative: "6d ago",
		amount: 8500,
		icon: <Utensils size={15} />,
		mark: avatar.pink,
	},
];

const naira = new Intl.NumberFormat("en-NG", {
	style: "currency",
	currency: "NGN",
	maximumFractionDigits: 0,
});

type SortKey = "merchant" | "category" | "spentAt" | "amount";

export const Route = createFileRoute("/_app/expenses/")({
	validateSearch: (search): { category?: string; page: number } => {
		const page = Number(search.page);

		return {
			category: typeof search.category === "string" ? search.category : undefined,
			page: Number.isInteger(page) && page >= 1 ? page : 1,
		};
	},
	component: Expenses,
});

function Expenses() {
	const { category, page: currentPage } = Route.useSearch();
	const navigate = Route.useNavigate();
	const [sort, setSort] = useState<{ key: SortKey; direction: "asc" | "desc" }>({
		key: "spentAt",
		direction: "desc",
	});
	const [expenseDialogOpen, setExpenseDialogOpen] = useState(false);

	const filtered = category
		? expenses.filter((expense) => expense.category.toLowerCase() === category.toLowerCase())
		: expenses;

	const visible = [...filtered].sort((left, right) => {
		const factor = sort.direction === "asc" ? 1 : -1;

		if (sort.key === "amount") return (left.amount - right.amount) * factor;
		// Lower ids are more recent, so descending order means id ascending.
		if (sort.key === "spentAt") return (left.id - right.id) * -factor;

		return left[sort.key].localeCompare(right[sort.key]) * factor;
	});

	function toggleSort(key: SortKey) {
		setSort((previous) =>
			previous.key === key
				? { key, direction: previous.direction === "asc" ? "desc" : "asc" }
				: { key, direction: "asc" },
		);
	}

	function changeCategory(value: string) {
		navigate({
			search: (previous) => ({ ...previous, category: value || undefined, page: 1 }),
		});
	}

	return (
		<div {...stylex.props(page.root)}>
			<header {...stylex.props(styles.header)}>
				<div>
					<h1 {...stylex.props(styles.title)}>Expenses</h1>
					<p {...stylex.props(styles.subtitle)}>
						Review, categorize, and understand every outflow.
					</p>
				</div>
				<div {...stylex.props(styles.actions)}>
					<Button variant="secondary" size="sm" type="button">
						<Download size={15} /> Export
					</Button>
					<Button size="sm" type="button" onClick={() => setExpenseDialogOpen(true)}>
						<Plus size={15} /> Add expense
					</Button>
					<AddExpenseDialog open={expenseDialogOpen} onOpenChange={setExpenseDialogOpen} />
				</div>
			</header>

			<section {...stylex.props(panel.base, styles.summaryGrid)} aria-label="Expense summary">
				<div {...stylex.props(styles.summaryItem)}>
					<span {...stylex.props(styles.summaryLabel)}>August spend</span>
					<strong {...stylex.props(styles.summaryValue)}>₦298,500</strong>
					<span {...stylex.props(styles.summaryFoot, styles.positive)}>
						<TrendingDown size={13} /> 8.4% from July
					</span>
				</div>
				<div {...stylex.props(styles.summaryItem)}>
					<span {...stylex.props(styles.summaryLabel)}>Transactions</span>
					<strong {...stylex.props(styles.summaryValue)}>24</strong>
					<span {...stylex.props(styles.summaryFoot)}>{visible.length} shown on this page</span>
				</div>
				<div {...stylex.props(styles.summaryItem)}>
					<span {...stylex.props(styles.summaryLabel)}>Largest category</span>
					<strong {...stylex.props(styles.summaryValue)}>Housing</strong>
					<span {...stylex.props(styles.summaryFoot)}>42% of monthly spend</span>
				</div>
			</section>

			<section {...stylex.props(panel.base, panel.flush)}>
				<div {...stylex.props(panel.heading, panel.headingInset)}>
					<div>
						<h2 {...stylex.props(panel.title)}>All transactions</h2>
						<p {...stylex.props(panel.copy)}>A complete record of your expense activity.</p>
					</div>
					<span {...stylex.props(tag.count)}>{visible.length} records</span>
				</div>

				<div {...stylex.props(styles.toolbar)}>
					<div {...stylex.props(styles.tabs)} aria-label="Expense views">
						<Button variant="ghost" size="sm" sx={[styles.tab, styles.tabActive]} type="button">
							All
						</Button>
						<Button variant="ghost" size="sm" sx={styles.tab} type="button">
							Recurring
						</Button>
						<Button variant="ghost" size="sm" sx={styles.tab} type="button">
							Needs review
						</Button>
					</div>
					<div {...stylex.props(styles.filters)}>
						<label {...stylex.props(field.search)}>
										<Search size={15} />
							<input
								{...stylex.props(field.searchInput)}
								aria-label="Search expenses"
								placeholder="Search by name, category, etc…"
							/>
						</label>
						<label {...stylex.props(field.pillSelect)}>
										<ListFilter size={14} />
							<select
								{...stylex.props(field.bareSelect)}
								aria-label="Filter by category"
								value={category ?? ""}
								onChange={(event) => changeCategory(event.target.value)}
							>
								<option value="">All categories</option>
								<option value="food">Food</option>
								<option value="transport">Transport</option>
								<option value="housing">Housing</option>
								<option value="utilities">Utilities</option>
							</select>
										<ChevronDown size={13} />
						</label>
						<Button variant="ghost" size="sm" sx={field.pillSelect} type="button">
										<Calendar size={14} /> Aug 01 — Aug 31 <ChevronDown size={13} />
						</Button>
					</div>
				</div>

				{visible.length === 0 ? (
					<div {...stylex.props(styles.empty)}>
						<strong {...stylex.props(styles.emptyTitle)}>No expenses in this category</strong>
						<p {...stylex.props(styles.emptyCopy)}>
							Try a different category, or add the first expense.
						</p>
						<Button size="sm" type="button" onClick={() => setExpenseDialogOpen(true)}>
							<Plus size={15} /> Add expense
						</Button>
					</div>
				) : (
					<div {...stylex.props(table.scroll)}>
						<table {...stylex.props(table.root)}>
							<thead>
								<tr>
									<th {...stylex.props(table.head)} scope="col">
										<Button
											variant="ghost" size="sm" sx={table.sortButton}
											type="button"
											onClick={() => toggleSort("merchant")}
										>
										Expense <ChevronsUpDown {...stylex.props(table.sortGlyph)} size={14} />
										</Button>
									</th>
									<th {...stylex.props(table.head)} scope="col">
										<Button
											variant="ghost" size="sm" sx={table.sortButton}
											type="button"
											onClick={() => toggleSort("category")}
										>
										Category <ChevronsUpDown {...stylex.props(table.sortGlyph)} size={14} />
										</Button>
									</th>
									<th {...stylex.props(table.head)} scope="col">
										Method
									</th>
									<th {...stylex.props(table.head)} scope="col">
										Added by
									</th>
									<th {...stylex.props(table.head)} scope="col">
										<Button
											variant="ghost" size="sm" sx={table.sortButton}
											type="button"
											onClick={() => toggleSort("spentAt")}
										>
										Date <ChevronsUpDown {...stylex.props(table.sortGlyph)} size={14} />
										</Button>
									</th>
									<th {...stylex.props(table.head, table.headRight)} scope="col">
										<Button
											variant="ghost" size="sm" sx={table.sortButton}
											type="button"
											onClick={() => toggleSort("amount")}
										>
										Amount <ChevronsUpDown {...stylex.props(table.sortGlyph)} size={14} />
										</Button>
									</th>
									<th {...stylex.props(table.head)} aria-label="Row actions" scope="col" />
								</tr>
							</thead>
							<tbody>
								{visible.map((expense) => (
									<tr {...stylex.props(table.row)} key={expense.id}>
										<td {...stylex.props(table.cell)}>
											<span {...stylex.props(table.identity)}>
												<span {...stylex.props(avatar.base, expense.mark)}>{expense.icon}</span>
												<span {...stylex.props(styles.tableIdentitySub)}>
													<Link
														{...stylex.props(table.nameLink)}
														params={{ expenseId: String(expense.id) }}
														to="/expenses/$expenseId"
													>
														{expense.merchant}
													</Link>
													<small {...stylex.props(table.nameSub)}>{expense.description}</small>
												</span>
											</span>
										</td>
										<td {...stylex.props(table.cell)}>
											<span {...stylex.props(tag.base, categoryTone[expense.category])}>
												{expense.category}
											</span>
										</td>
										<td {...stylex.props(table.cell)}>
											<span {...stylex.props(styles.methodCell)}>
									<CreditCard size={15} /> {expense.method}
											</span>
										</td>
										<td {...stylex.props(table.cell)}>
											<span {...stylex.props(styles.personCell)}>
												<span {...stylex.props(avatar.base, avatar.slate, styles.personAvatar)}>
													CM
												</span>
												Chibuike
											</span>
										</td>
										<td {...stylex.props(table.cell, table.muted)}>{expense.relative}</td>
										<td {...stylex.props(table.cell, table.amount)}>
											−{naira.format(expense.amount)}
										</td>
										<td {...stylex.props(table.cell)}>
											<Button
												variant="ghost" size="icon"
												aria-label={`More options for ${expense.merchant}`}
												type="button"
											>
									<MoreHorizontal size={16} />
											</Button>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				)}

				<div {...stylex.props(table.footer)}>
					<span>Page {currentPage} of 1 · 24 total transactions</span>
					<div {...stylex.props(styles.pagination)}>
						<Button
							variant="ghost" size="icon" sx={[styles.pageButton, styles.pageButtonDisabled]}
							aria-label="Previous page"
							disabled
							type="button"
						>
							<ChevronLeft size={14} />
						</Button>
						<Button
							variant="ghost" size="sm" sx={[styles.pageButton, styles.pageButtonCurrent, styles.pageNumber]}
							aria-current="page"
							type="button"
						>
							1
						</Button>
						<Button
							variant="ghost" size="icon" sx={[styles.pageButton, styles.pageButtonDisabled]}
							aria-label="Next page"
							disabled
							type="button"
						>
							<ChevronRight size={14} />
						</Button>
					</div>
				</div>
			</section>
		</div>
	);
}
