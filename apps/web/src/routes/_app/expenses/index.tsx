import { Button, Checkbox, Tab, Tabs, useToast } from "@expensetracker/ui";
import { createFileRoute } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { formatISO, isValid, max, parseISO } from "date-fns";
import { useDeferredValue, useRef, useState, useTransition } from "react";
import {
	ChevronDown,
	ChevronsUpDown,
	ChevronUp,
	Download,
	Pencil,
	Plus,
	Trash2,
} from "lucide-react";
import { AddExpenseDialog } from "../../../components/add-expense-dialog";
import { BulkBar } from "../../../components/bulk-bar";
import { CategoryFilter } from "../../../components/category-filter";
import { CategoryTile } from "../../../components/category-tile";
import { DateFilter } from "../../../components/date-filter";
import { DeleteExpenseDialog } from "../../../components/delete-expense-dialog";
import { DescriptionDrawer } from "../../../components/description-drawer";
import { EditableCategory } from "../../../components/editable-category";
import { EditableDate } from "../../../components/editable-date";
import { EditableDescription } from "../../../components/editable-description";
import { EditableText } from "../../../components/editable-text";
import { EmptyState } from "../../../components/empty-state";
import { ExpandingSearch } from "../../../components/expanding-search";
import { OptionFilter } from "../../../components/option-filter";
import type { RowAction } from "../../../components/row-actions";
import { TableFooter, rowLimits } from "../../../components/table-footer";
import { type Expense, expenses } from "../../../expenses";
import { useMediaQuery } from "../../../hooks/use-media-query";
import { useRowSelection } from "../../../hooks/use-row-selection";
import { page, table } from "../../../ui-styles";
import { color, font, motion, size, space } from "../../../tokens.stylex";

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
	actions: { alignItems: "center", display: "flex", gap: space.xs },
	controls: { alignItems: "flex-start", display: "flex", flexWrap: "wrap", gap: space.sm },
	filters: {
		alignItems: "center",
		display: "flex",
		flexBasis: { default: 320, "@media (max-width: 720px)": "100%" },
		flexGrow: 1,
		flexWrap: "wrap",
		gap: space.xs,
		justifyContent: { default: "flex-end", "@media (max-width: 720px)": "flex-start" },
	},
	clearFilters: { minHeight: size.controlLg, paddingInline: space.sm },
	ledger: { fontVariantNumeric: "tabular-nums", marginTop: space.md },
	pending: { opacity: 0.6, transition: `opacity ${motion.fast}` },
	ledgerInner: { minWidth: { default: 760, "@media (max-width: 720px)": 0 } },
	row: {
		alignItems: "center",
		columnGap: { default: space.md, "@media (max-width: 720px)": space.sm },
		display: "grid",
		gridTemplateColumns: {
			default: "16px 32px minmax(0, 1fr) minmax(0, 1fr) 104px 88px 112px",
			"@media (max-width: 720px)": "16px 32px max-content minmax(0, 1fr) max-content",
		},
		paddingInline: { default: space.md, "@media (max-width: 720px)": space.sm },
	},
	headExpense: { gridColumn: "2 / 4" },
	headDate: { justifySelf: { default: "start", "@media (max-width: 720px)": "end" } },
	headCategory: { display: { default: "inline", "@media (max-width: 720px)": "none" } },
	headAmount: { textAlign: "right" },
	line: { paddingBlock: { default: 0, "@media (max-width: 720px)": space.xxs } },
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
	sortActive: { color: color.ink },
	sortGlyph: { color: color.inkFaint },
	select: { gridRow: { default: "auto", "@media (max-width: 720px)": "1 / 3" } },
	tile: { gridRow: { default: "auto", "@media (max-width: 720px)": "1 / 3" } },
	name: {
		color: color.ink,
		fontWeight: font.weightMedium,
		gridColumn: { default: "auto", "@media (max-width: 720px)": "3 / 5" },
	},
	description: { display: { default: "inline", "@media (max-width: 720px)": "none" } },
	date: {
		gridColumn: { default: "auto", "@media (max-width: 720px)": "4" },
		gridRow: { default: "auto", "@media (max-width: 720px)": "2" },
	},
	category: {
		gridColumn: { default: "auto", "@media (max-width: 720px)": "3" },
		gridRow: { default: "auto", "@media (max-width: 720px)": "2" },
	},
	amount: {
		color: color.ink,
		fontWeight: font.weightSemibold,
		justifySelf: "end",
		textAlign: "right",
	},
});

type View = "all" | "recurring" | "review";

const naira = new Intl.NumberFormat("en-NG", {
	style: "currency",
	currency: "NGN",
	maximumFractionDigits: 0,
});

const amountRanges = [
	{ label: "Under ₦10,000", min: 0, below: 10_000 },
	{ label: "₦10,000 to ₦49,999", min: 10_000, below: 50_000 },
	{ label: "₦50,000 and over", min: 50_000, below: Number.POSITIVE_INFINITY },
];

type SortKey = "date" | "amount";

type ExpenseSearch = {
	amount?: string[];
	category?: string[];
	from?: string;
	limit?: number;
	page: number;
	q?: string;
	to?: string;
};

export const Route = createFileRoute("/_app/expenses/")({
	validateSearch: (search): ExpenseSearch => {
		const page = Number(search.page);
		const limit = Number(search.limit);
		const from = String(search.from);
		const to = String(search.to);
		const hasDates = isValid(parseISO(from)) && isValid(parseISO(to));

		return {
			amount: Array.isArray(search.amount) ? search.amount.map(String) : undefined,
			category: Array.isArray(search.category) ? search.category.map(String) : undefined,
			from: hasDates ? from : undefined,
			to: hasDates ? to : undefined,
			page: Number.isInteger(page) && page >= 1 ? page : 1,
			limit: rowLimits.includes(limit) ? limit : undefined,
			q: typeof search.q === "string" ? search.q : undefined,
		};
	},
	component: Expenses,
});

function Expenses() {
	const { amount = [], category = [], from, limit = 10, page: requestedPage, q, to } = Route.useSearch();
	const navigate = Route.useNavigate();
	const [sort, setSort] = useState<{ key: SortKey; direction: "asc" | "desc" }>({
		key: "amount",
		direction: "desc",
	});
	const [view, setView] = useState<View>("all");
	const [query, setQuery] = useState(q ?? "");
	const [lastQ, setLastQ] = useState(q);
	const [expenseDialogOpen, setExpenseDialogOpen] = useState(false);
	const [rows, setRows] = useState(expenses);
	const [deleting, setDeleting] = useState<Expense[]>([]);
	const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
	const [describing, setDescribing] = useState<Expense | null>(null);
	const [descriptionOpen, setDescriptionOpen] = useState(false);
	const descriptionHidden = useMediaQuery("(max-width: 720px)");
	const ledgerRef = useRef<HTMLDivElement>(null);
	const [isPending, startFilter] = useTransition();
	const deferredQuery = useDeferredValue(query);

	const firstDay = from ? parseISO(from) : null;
	const lastDay = to ? parseISO(to) : null;
	const chosenRanges = amountRanges.filter((range) => amount.includes(range.label));
	const isFiltered = category.length > 0 || amount.length > 0 || firstDay !== null;

	if (q !== lastQ) {
		setLastQ(q);
		if (q) {
			setQuery(q);
			setView("all");
		}
	}

	const visible = rows
		.filter((row) => {
			if (view === "recurring") return row.recurring;
			if (view === "review") return row.needsReview;
			return true;
		})
		.filter((row) => category.length === 0 || category.includes(row.category))
		.filter((row) => !firstDay || !lastDay || (row.date >= firstDay && row.date <= lastDay))
		.filter(
			(row) =>
				chosenRanges.length === 0 ||
				chosenRanges.some((range) => row.amount >= range.min && row.amount < range.below),
		)
		.filter((row) => `${row.name} ${row.description}`.toLowerCase().includes(deferredQuery.trim().toLowerCase()))
		.sort((left, right) => {
			const factor = sort.direction === "asc" ? 1 : -1;
			return (Number(left[sort.key]) - Number(right[sort.key])) * factor;
		});

	const pageCount = Math.max(1, Math.ceil(visible.length / limit));
	const currentPage = Math.min(requestedPage, pageCount);
	const pageRows = visible.slice((currentPage - 1) * limit, currentPage * limit);

	const { selected, allSelected, someSelected, toggleAll, toggleRow, clear } = useRowSelection(
		pageRows.map((row) => row.id),
	);
	const chosen = visible.filter((row) => selected.includes(row.id));
	const toast = useToast();
	const ariaSort = sort.direction === "asc" ? "ascending" : "descending";
	const SortArrow = sort.direction === "asc" ? ChevronUp : ChevronDown;

	const bulkActions: RowAction[] = [];
	if (descriptionHidden && chosen.length === 1) {
		bulkActions.push({
			label: "Edit description",
			icon: <Pencil size={16} />,
			onClick: () => {
				setDescribing(chosen[0]);
				setDescriptionOpen(true);
			},
		});
	}
	bulkActions.push({
		label: "Delete",
		icon: <Trash2 size={16} />,
		destructive: true,
		onClick: () => {
			setDeleting(chosen);
			setDeleteDialogOpen(true);
		},
	});

	function moveChosen(next: string) {
		for (const row of chosen) updateRow(row.id, { category: next });
		toast.add({ title: `${chosen.length} ${chosen.length === 1 ? "expense" : "expenses"} moved to ${next}` });
		clear();
	}

	function changePage(next: number) {
		navigate({ search: (previous) => ({ ...previous, page: next }), resetScroll: false });
	}

	function changeView(next: View) {
		startFilter(() => {
			setView(next);
			changePage(1);
		});
	}

	function toggleSort(key: SortKey) {
		startFilter(() => {
			setSort((previous) =>
				previous.key === key
					? { key, direction: previous.direction === "asc" ? "desc" : "asc" }
					: { key, direction: "desc" },
			);
			changePage(1);
		});
	}

	function updateRow(id: number, changes: Partial<Expense>) {
		setRows((previous) => previous.map((row) => (row.id === id ? { ...row, ...changes } : row)));
	}

	function changeQuery(value: string) {
		setQuery(value);
		navigate({ search: (previous) => ({ ...previous, page: 1, q: undefined }), replace: true, resetScroll: false });
	}

	function changeFilters(changes: Partial<ExpenseSearch>) {
		startFilter(() => {
			navigate({ search: (previous) => ({ ...previous, ...changes, page: 1 }), resetScroll: false });
		});
	}

	return (
		<>
			<header {...stylex.props(styles.header)}>
				<h1 {...stylex.props(styles.title)}>Expenses</h1>
				{rows.length > 0 && (
					<div {...stylex.props(styles.actions)}>
						<Button variant="tertiary" size="sm" type="button">
							<Download size={16} /> Export
						</Button>
						<Button size="sm" type="button" onClick={() => setExpenseDialogOpen(true)}>
							<Plus size={16} /> Add expense
						</Button>
					</div>
				)}
				<AddExpenseDialog open={expenseDialogOpen} onOpenChange={setExpenseDialogOpen} />
			</header>
			<div {...stylex.props(page.root, rows.length === 0 && page.fill)}>
				{rows.length === 0 ? (
					<div {...stylex.props(page.fill)} ref={ledgerRef}>
						<EmptyState
							illustration="receipt"
							title="No expenses yet"
							copy="Add an expense to see it here."
							action={
								<Button size="sm" type="button" onClick={() => setExpenseDialogOpen(true)}>
									<Plus size={16} /> Add expense
								</Button>
							}
						/>
					</div>
				) : (
					<>
						<div {...stylex.props(styles.controls)}>
							<Tabs aria-label="Expense views" fillOnMobile value={view} onValueChange={changeView}>
								<Tab value="all">All</Tab>
								<Tab value="recurring">Recurring</Tab>
								<Tab value="review">Needs review</Tab>
							</Tabs>
							<div {...stylex.props(styles.filters)} role="group" aria-label="Filters">
								<CategoryFilter selected={category} onChange={(next) => changeFilters({ category: next })} />
								<DateFilter
									from={firstDay}
									to={lastDay}
									defaultMonth={max(expenses.map((expense) => expense.date))}
									onChange={(start, end) =>
										changeFilters({
											from: formatISO(start, { representation: "date" }),
											to: formatISO(end, { representation: "date" }),
										})
									}
									onClear={() => changeFilters({ from: undefined, to: undefined })}
								/>
								<OptionFilter
									label="Amount"
									options={amountRanges}
									selected={amount}
									onChange={(next) => changeFilters({ amount: next })}
								/>
								{isFiltered && (
									<Button
										variant="ghost"
										type="button"
										sx={styles.clearFilters}
										onClick={() =>
											changeFilters({ amount: undefined, category: undefined, from: undefined, to: undefined })
										}
									>
										Clear
									</Button>
								)}
								<ExpandingSearch label="Search expenses" value={query} onChange={changeQuery} />
							</div>
						</div>

						<div {...stylex.props(styles.ledger)} ref={ledgerRef} role="table" aria-label="Expenses">
							<div {...stylex.props(table.scroller)}>
								<div {...stylex.props(styles.ledgerInner, (isPending || query !== deferredQuery) && styles.pending)}>
									<div {...stylex.props(styles.row, table.head)} role="row">
										<Checkbox
											aria-label="Select all expenses"
											checked={allSelected}
											indeterminate={someSelected}
											onCheckedChange={toggleAll}
										/>
										<span {...stylex.props(styles.headExpense)} role="columnheader">Expense</span>
										<span {...stylex.props(styles.description)} role="columnheader">Description</span>
										<span {...stylex.props(styles.headCategory)} role="columnheader">Category</span>
										<span {...stylex.props(styles.headDate)} role="columnheader" aria-sort={sort.key === "date" ? ariaSort : undefined}>
											<button
												{...stylex.props(styles.sortButton, sort.key === "date" && styles.sortActive)}
												type="button"
												onClick={() => toggleSort("date")}
											>
												Date
												{sort.key === "date" ? <SortArrow size={14} /> : <ChevronsUpDown {...stylex.props(styles.sortGlyph)} size={14} />}
											</button>
										</span>
										<span {...stylex.props(styles.headAmount)} role="columnheader" aria-sort={sort.key === "amount" ? ariaSort : undefined}>
											<button
												{...stylex.props(styles.sortButton, sort.key === "amount" && styles.sortActive)}
												type="button"
												onClick={() => toggleSort("amount")}
											>
												Amount
												{sort.key === "amount" ? <SortArrow size={14} /> : <ChevronsUpDown {...stylex.props(styles.sortGlyph)} size={14} />}
											</button>
										</span>
									</div>

									{visible.length === 0 && (
										<EmptyState illustration="search" title="No expenses found" copy="Try a different search or filter." />
									)}

									{pageRows.map((expense) => (
										<div
											{...stylex.props(
												styles.row,
												table.line,
												styles.line,
												selected.includes(expense.id) && table.lineSelected,
											)}
											key={expense.id}
											role="row"
										>
											<Checkbox
												aria-label={`Select ${expense.name}`}
												checked={selected.includes(expense.id)}
												onCheckedChange={() => toggleRow(expense.id)}
												sx={styles.select}
											/>
											<CategoryTile category={expense.category} sx={styles.tile} />
											<EditableText
												label="Name"
												value={expense.name}
												onSave={(name) => updateRow(expense.id, { name })}
												sx={styles.name}
											/>
											<EditableDescription
												label={`Description of ${expense.name}`}
												value={expense.description}
												onSave={(description) => updateRow(expense.id, { description })}
												sx={styles.description}
											/>
											<EditableCategory
												label={`Category of ${expense.name}`}
												value={expense.category}
												onChange={(next) => updateRow(expense.id, { category: next })}
												sx={styles.category}
											/>
											<EditableDate
												label={`Date of ${expense.name}`}
												value={expense.date}
												onChange={(date) => updateRow(expense.id, { date })}
												sx={styles.date}
											/>
											<EditableText
												label={`Amount of ${expense.name}`}
												value={naira.format(expense.amount)}
												onSave={(text) => {
													const amount = Number(text.replace(/[^\d.]/g, ""));
													if (amount > 0) updateRow(expense.id, { amount });
												}}
												inputMode="decimal"
												sx={styles.amount}
											/>
										</div>
									))}
								</div>
							</div>
							{visible.length > 0 && (
								<TableFooter
									rowCount={visible.length}
									page={currentPage}
									limit={limit}
									onPageChange={changePage}
									onLimitChange={(next) =>
										navigate({ search: (previous) => ({ ...previous, page: 1, limit: next }), resetScroll: false })
									}
								/>
							)}
						</div>
					</>
				)}

				{describing && (
					<DescriptionDrawer
						open={descriptionOpen}
						onOpenChange={setDescriptionOpen}
						value={describing.description}
						onSave={(description) => updateRow(describing.id, { description })}
					/>
				)}

				{deleting.length > 0 && (
					<DeleteExpenseDialog
						expenses={deleting}
						open={deleteDialogOpen}
						onOpenChange={setDeleteDialogOpen}
						onDelete={() => {
							setRows((previous) => previous.filter((row) => !deleting.includes(row)));
							setDeleteDialogOpen(false);
						}}
						finalFocus={() => (rows.includes(deleting[0]) ? true : ledgerRef.current)}
					/>
				)}
			</div>
			{chosen.length > 0 && (
				<BulkBar
					items={chosen}
					actions={bulkActions}
					onCategoryChange={moveChosen}
					onClear={clear}
				/>
			)}
		</>
	);
}
