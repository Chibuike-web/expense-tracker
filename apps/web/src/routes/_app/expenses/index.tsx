import {
	Button,
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@expensetracker/ui";
import { createFileRoute } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { useDeferredValue, useState, useTransition } from "react";
import {
	ChevronLeft,
	ChevronRight,
	ChevronsUpDown,
	CreditCard,
	Download,
	ListFilter,
	MoreHorizontal,
	Pencil,
	Plus,
	Receipt,
	Repeat,
	Scale,
	Search,
	Trash2,
} from "lucide-react";
import { AddExpenseDialog } from "../../../components/add-expense-dialog";
import { ShareMeter } from "../../../components/share-meter";
import { EditExpenseRow } from "../../../components/edit-expense-row";
import { categories } from "../../../categories";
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
	actions: { alignItems: "center", display: "flex", gap: space.xs },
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
	tileNotePositive: { color: color.positive },
	controls: {
		alignItems: "center",
		display: "flex",
		flexWrap: "wrap",
		gap: space.md,
		justifyContent: "space-between",
		marginTop: space.xl,
	},
	tabs: {
		backgroundColor: color.surfaceMuted,
		borderRadius: radius.md,
		display: "flex",
		gap: space.xxxs,
		padding: space.xxxs,
	},
	tab: {
		alignItems: "center",
		backgroundColor: "transparent",
		borderRadius: radius.sm,
		borderWidth: 0,
		color: color.inkFaint,
		cursor: "pointer",
		display: "inline-flex",
		fontFamily: "inherit",
		fontSize: font.sizeSm,
		fontWeight: font.weightMedium,
		gap: 6,
		height: size.controlSm,
		paddingInline: space.sm,
	},
	tabActive: {
		backgroundColor: color.surface,
		boxShadow: "0 1px 2px rgb(16 17 20 / 8%)",
		color: color.ink,
	},
	tabCount: { color: color.inkFaint, fontVariantNumeric: "tabular-nums" },
	finders: {
		alignItems: "center",
		display: "flex",
		gap: space.xs,
		width: { default: "auto", "@media (max-width: 720px)": "100%" },
	},
	search: {
		alignItems: "center",
		backgroundColor: color.surfaceSunken,
		borderColor: { default: color.line, ":focus-within": color.accentBorder },
		borderRadius: radius.full,
		borderStyle: "solid",
		borderWidth: 1,
		boxShadow: { default: "none", ":focus-within": "0 0 0 3px rgb(11 107 255 / 14%)" },
		color: color.inkFaint,
		display: "inline-flex",
		flexGrow: { default: 0, "@media (max-width: 720px)": 1 },
		flexShrink: 1,
		gap: space.xs,
		height: size.controlMd,
		maxWidth: "100%",
		minWidth: 0,
		paddingInline: space.sm,
		width: 320,
	},
	searchInput: {
		backgroundColor: "transparent",
		borderWidth: 0,
		color: color.ink,
		flex: 1,
		fontFamily: "inherit",
		fontSize: font.sizeBase,
		minWidth: 0,
		outlineStyle: "none",
		"::placeholder": { color: color.inkFaint },
	},
	ledger: {
		borderColor: color.line,
		borderRadius: radius.lg,
		borderStyle: "solid",
		borderWidth: 1,
		fontVariantNumeric: "tabular-nums",
		marginTop: space.sm,
		overflow: "hidden",
	},
	scroller: { overflowX: "auto", scrollbarWidth: "none" },
	pending: { opacity: 0.6, transition: `opacity ${motion.fast}` },
	ledgerInner: { minWidth: 900 },
	row: {
		alignItems: "center",
		columnGap: space.md,
		display: "grid",
		gridTemplateColumns: "20px minmax(0, 1fr) minmax(0, 1.2fr) 80px 120px 152px 112px 28px",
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
		borderBottomWidth: 1,
		minHeight: 52,
	},
	lineGrey: { backgroundColor: color.surfaceMuted },
	sortButton: {
		alignItems: "center",
		backgroundColor: "transparent",
		borderWidth: 0,
		color: { default: "inherit", ":hover": color.ink },
		cursor: "pointer",
		display: "inline-flex",
		font: "inherit",
		gap: space.xxs,
		padding: 0,
		whiteSpace: "nowrap",
	},
	sortGlyph: { color: color.inkFaint },
	checkbox: { accentColor: color.accent, cursor: "pointer", height: 16, margin: 0, width: 16 },
	name: {
		color: color.ink,
		fontWeight: font.weightMedium,
		overflow: "hidden",
		textOverflow: "ellipsis",
		whiteSpace: "nowrap",
	},
	description: {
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
	dot: { borderRadius: radius.full, flex: "0 0 8px", height: 8, width: 8 },
	amount: {
		color: color.ink,
		fontWeight: font.weightSemibold,
		textAlign: "right",
		whiteSpace: "nowrap",
	},
	menuIcon: { color: color.inkSoft, display: "inline-flex" },
	empty: {
		alignItems: "center",
		borderBottomColor: color.line,
		borderBottomStyle: "solid",
		borderBottomWidth: 1,
		display: "flex",
		flexDirection: "column",
		gap: space.xs,
		paddingBlock: space.xxl,
		textAlign: "center",
	},
	emptyTitle: { color: color.ink, fontWeight: font.weightSemibold },
	emptyCopy: { color: color.inkFaint },
	pager: {
		alignItems: "center",
		backgroundColor: color.surfaceSunken,
		color: color.inkSoft,
		display: "flex",
		fontSize: font.sizeSm,
		height: 56,
		justifyContent: "space-between",
		paddingInline: space.lg,
	},
	pagerNav: {
		alignItems: "center",
		backgroundColor: color.surface,
		borderColor: color.line,
		borderRadius: radius.full,
		borderStyle: "solid",
		borderWidth: 1,
		display: "flex",
		gap: space.xxxs,
		padding: 3,
	},
	pagerButton: {
		alignItems: "center",
		backgroundColor: { default: "transparent", ":hover": color.surfaceMuted },
		borderRadius: radius.full,
		borderWidth: 0,
		color: color.ink,
		cursor: "pointer",
		display: "inline-flex",
		fontSize: font.sizeSm,
		fontVariantNumeric: "tabular-nums",
		height: size.controlSm,
		justifyContent: "center",
		minWidth: size.controlSm,
		transition: `background-color ${motion.fast}`,
	},
	pagerCurrent: { backgroundColor: color.accentSoft, color: color.accentInk },
	pagerDisabled: { cursor: "not-allowed", opacity: 0.35 },
});

type Expense = {
	id: number;
	day: number;
	name: string;
	description: string;
	category: string;
	amount: number;
	share: number;
};

const expenses: Expense[] = [
	{ id: 1, day: 12, name: "Urban Apartments", description: "August rent", category: "Housing", amount: 180000, share: 42 },
	{ id: 2, day: 10, name: "Lagos Power Co.", description: "Prepaid electricity", category: "Utilities", amount: 47500, share: 11.1 },
	{ id: 3, day: 15, name: "Green Basket Market", description: "Weekly groceries", category: "Food", amount: 38500, share: 9 },
	{ id: 4, day: 6, name: "Pulse Gym", description: "Monthly membership", category: "Lifestyle", amount: 25000, share: 5.8 },
	{
		id: 5,
		day: 14,
		name: "Northside Fuel",
		description: "Fuel top-up at Northside on the way to Ibadan for Tobi's wedding, paid cash",
		category: "Transport",
		amount: 24000,
		share: 5.6,
	},
	{ id: 6, day: 5, name: "Northside Fuel", description: "Fuel top-up", category: "Transport", amount: 20000, share: 4.7 },
	{ id: 7, day: 11, name: "Mama Put Kitchen", description: "Team lunch", category: "Food", amount: 12000, share: 2.8 },
	{ id: 8, day: 7, name: "Lekki Cinema", description: "Movie night", category: "Lifestyle", amount: 9000, share: 2.1 },
	{ id: 9, day: 9, name: "The Daily Grind", description: "Coffee and breakfast", category: "Food", amount: 8500, share: 2 },
	{ id: 10, day: 13, name: "CityRide", description: "Trip to Victoria Island", category: "Transport", amount: 6200, share: 1.4 },
];

const naira = new Intl.NumberFormat("en-NG", {
	style: "currency",
	currency: "NGN",
	maximumFractionDigits: 0,
});

const dotFor = (label: string) => categories.find((category) => category.label === label)?.dot;

type SortKey = "day" | "amount";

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
	const { category } = Route.useSearch();
	const navigate = Route.useNavigate();
	const [sort, setSort] = useState<{ key: SortKey; direction: "asc" | "desc" }>({
		key: "amount",
		direction: "desc",
	});
	const [query, setQuery] = useState("");
	const [expenseDialogOpen, setExpenseDialogOpen] = useState(false);
	const [rows, setRows] = useState(expenses);
	const [editingId, setEditingId] = useState<number | null>(null);
	const [selected, setSelected] = useState<number[]>([]);
	const [isPending, startFilter] = useTransition();
	const deferredQuery = useDeferredValue(query);

	const visible = rows
		.filter((row) => !category || row.category.toLowerCase() === category.toLowerCase())
		.filter((row) => `${row.name} ${row.description}`.toLowerCase().includes(deferredQuery.trim().toLowerCase()))
		.sort((left, right) => {
			const factor = sort.direction === "asc" ? 1 : -1;
			return (left[sort.key] - right[sort.key]) * factor;
		});

	const allSelected = visible.length > 0 && visible.every((row) => selected.includes(row.id));
	const someSelected = !allSelected && visible.some((row) => selected.includes(row.id));

	function toggleSort(key: SortKey) {
		startFilter(() =>
			setSort((previous) =>
				previous.key === key
					? { key, direction: previous.direction === "asc" ? "desc" : "asc" }
					: { key, direction: "desc" },
			),
		);
	}

	function toggleRow(id: number) {
		setSelected((previous) =>
			previous.includes(id) ? previous.filter((value) => value !== id) : [...previous, id],
		);
	}

	function changeCategory(value: string) {
		startFilter(() => {
			navigate({ search: (previous) => ({ ...previous, category: value || undefined, page: 1 }) });
		});
	}

	return (
		<div {...stylex.props(page.root)}>
			<header {...stylex.props(styles.header)}>
				<h1 {...stylex.props(styles.title)}>Expenses</h1>
				<div {...stylex.props(styles.actions)}>
					<Button variant="secondary" size="sm" type="button">
						<Download size={16} /> Export
					</Button>
					<Button size="sm" type="button" onClick={() => setExpenseDialogOpen(true)}>
						<Plus size={16} /> Add expense
					</Button>
					<AddExpenseDialog open={expenseDialogOpen} onOpenChange={setExpenseDialogOpen} />
				</div>
			</header>

			<section {...stylex.props(styles.strip)} aria-label="Expense summary">
				<div {...stylex.props(styles.tile)}>
					<span {...stylex.props(styles.tileLabel)}>August spend</span>
					<strong {...stylex.props(styles.tileValue)}>₦428,500</strong>
					<span {...stylex.props(styles.tileFoot)}>
						<span {...stylex.props(styles.tileNotePositive)}>↘ 8.4% vs. July</span>
						<Receipt size={15} />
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
				<div {...stylex.props(styles.tile)}>
					<span {...stylex.props(styles.tileLabel)}>Average expense</span>
					<strong {...stylex.props(styles.tileValue)}>₦17,854</strong>
					<span {...stylex.props(styles.tileFoot)}>
						Median ₦12,000
						<Scale size={15} />
					</span>
				</div>
				<div {...stylex.props(styles.tile)}>
					<span {...stylex.props(styles.tileLabel)}>Recurring</span>
					<strong {...stylex.props(styles.tileValue)}>₦231,500</strong>
					<span {...stylex.props(styles.tileFoot)}>
						4 active this month
						<Repeat size={15} />
					</span>
				</div>
			</section>

			<div {...stylex.props(styles.controls)}>
				<div {...stylex.props(styles.tabs)} role="tablist" aria-label="Expense views">
					<button {...stylex.props(styles.tab, styles.tabActive)} role="tab" aria-selected type="button">
						All <span {...stylex.props(styles.tabCount)}>24</span>
					</button>
					<button {...stylex.props(styles.tab)} role="tab" aria-selected={false} type="button">
						Recurring <span {...stylex.props(styles.tabCount)}>4</span>
					</button>
					<button {...stylex.props(styles.tab)} role="tab" aria-selected={false} type="button">
						Needs review <span {...stylex.props(styles.tabCount)}>2</span>
					</button>
				</div>
				<div {...stylex.props(styles.finders)}>
					<label {...stylex.props(styles.search)}>
						<Search size={15} />
						<input
							{...stylex.props(styles.searchInput)}
							aria-label="Search expenses"
							placeholder="Search by name or note"
							value={query}
							onChange={(event) => setQuery(event.target.value)}
						/>
					</label>
					<DropdownMenu>
						<DropdownMenuTrigger render={<Button variant="secondary" size="sm" type="button" />}>
							<ListFilter size={16} /> Filter
						</DropdownMenuTrigger>
						<DropdownMenuContent align="end" sideOffset={4}>
							<DropdownMenuItem onClick={() => changeCategory("")}>All categories</DropdownMenuItem>
							<DropdownMenuSeparator />
							{categories.map((option) => (
								<DropdownMenuItem
									key={option.label}
									onClick={() => changeCategory(option.label.toLowerCase())}
								>
									<span {...stylex.props(styles.dot, option.dot)} />
									{option.label}
								</DropdownMenuItem>
							))}
						</DropdownMenuContent>
					</DropdownMenu>
				</div>
			</div>

			<div {...stylex.props(styles.ledger)} role="table" aria-label="Expenses">
				<div {...stylex.props(styles.scroller)}>
				<div {...stylex.props(styles.ledgerInner, (isPending || query !== deferredQuery) && styles.pending)}>
					<div {...stylex.props(styles.row, styles.head)} role="row">
						<input
							{...stylex.props(styles.checkbox)}
							aria-label="Select all expenses"
							checked={allSelected}
							ref={(node) => {
								if (node) node.indeterminate = someSelected;
							}}
							type="checkbox"
							onChange={() => setSelected(allSelected ? [] : visible.map((row) => row.id))}
						/>
						<span role="columnheader">Expense</span>
						<span role="columnheader">Description</span>
						<span role="columnheader">
							<button {...stylex.props(styles.sortButton)} type="button" onClick={() => toggleSort("day")}>
								Date <ChevronsUpDown {...stylex.props(styles.sortGlyph)} size={14} />
							</button>
						</span>
						<span role="columnheader">Category</span>
						<span role="columnheader" title="Share of August spending">
							Share of total
						</span>
						<span {...stylex.props(styles.amount)} role="columnheader">
							<button {...stylex.props(styles.sortButton)} type="button" onClick={() => toggleSort("amount")}>
								Amount <ChevronsUpDown {...stylex.props(styles.sortGlyph)} size={14} />
							</button>
						</span>
						<span />
					</div>

					{visible.length === 0 && (
						<div {...stylex.props(styles.empty)}>
							<strong {...stylex.props(styles.emptyTitle)}>No expenses found</strong>
							<span {...stylex.props(styles.emptyCopy)}>Try a different search or filter.</span>
						</div>
					)}

					{visible.map((expense) => (
						<div key={expense.id} role="rowgroup">
							<div
								{...stylex.props(
									styles.row,
									styles.line,
									(selected.includes(expense.id) || editingId === expense.id) && styles.lineGrey,
								)}
								role="row"
							>
								<input
									{...stylex.props(styles.checkbox)}
									aria-label={`Select ${expense.name}`}
									checked={selected.includes(expense.id)}
									type="checkbox"
									onChange={() => toggleRow(expense.id)}
								/>
								<span {...stylex.props(styles.name)}>{expense.name}</span>
								<span {...stylex.props(styles.description)} title={expense.description}>
									{expense.description}
								</span>
								<span {...stylex.props(styles.date)}>Aug {expense.day}</span>
								<span {...stylex.props(styles.category)}>
									<span {...stylex.props(styles.dot, dotFor(expense.category))} />
									{expense.category}
								</span>
								<ShareMeter share={expense.share} />
								<strong {...stylex.props(styles.amount)}>{naira.format(expense.amount)}</strong>
								<DropdownMenu>
									<DropdownMenuTrigger
										render={<Button variant="ghost" size="iconSm" type="button" />}
										aria-label={`Actions for ${expense.name}`}
									>
										<MoreHorizontal size={16} />
									</DropdownMenuTrigger>
									<DropdownMenuContent align="end" sideOffset={4}>
										<DropdownMenuItem onClick={() => setEditingId(expense.id)}>
											<span {...stylex.props(styles.menuIcon)}>
												<Pencil size={16} />
											</span>
											Edit
										</DropdownMenuItem>
										<DropdownMenuSeparator />
										<DropdownMenuItem
											variant="destructive"
											onClick={() => setRows((previous) => previous.filter((row) => row.id !== expense.id))}
										>
											<Trash2 size={16} />
											Delete
										</DropdownMenuItem>
									</DropdownMenuContent>
								</DropdownMenu>
							</div>
							{editingId === expense.id && (
								<EditExpenseRow
									expense={expense}
									date={`Aug ${expense.day}`}
									onCancel={() => setEditingId(null)}
									onSave={(draft) => {
										setRows((previous) =>
											previous.map((row) => (row.id === expense.id ? { ...row, ...draft } : row)),
										);
										setEditingId(null);
									}}
								/>
							)}
						</div>
					))}
				</div>
				</div>
					<div {...stylex.props(styles.pager)}>
						<span>Rows per page 10</span>
						<nav {...stylex.props(styles.pagerNav)} aria-label="Pages">
							<button
								{...stylex.props(styles.pagerButton, styles.pagerDisabled)}
								aria-label="Previous page"
								disabled
								type="button"
							>
								<ChevronLeft size={16} />
							</button>
							<button {...stylex.props(styles.pagerButton, styles.pagerCurrent)} aria-current="page" type="button">
								1
							</button>
							<button {...stylex.props(styles.pagerButton)} type="button">
								2
							</button>
							<button {...stylex.props(styles.pagerButton)} type="button">
								3
							</button>
							<button {...stylex.props(styles.pagerButton)} aria-label="Next page" type="button">
								<ChevronRight size={16} />
							</button>
						</nav>
					</div>
			</div>
		</div>
	);
}
