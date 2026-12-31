import {
	AlertDialog,
	Button,
	Checkbox,
	DialogBody,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogTitle,
	Tab,
	Tabs,
	useToast,
} from "@expensetracker/ui";
import { createFileRoute } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { format } from "date-fns";
import {
	CirclePause,
	CirclePlay,
	CircleStop,
	Pencil,
	Plus,
	Repeat,
} from "lucide-react";
import { useDeferredValue, useState, useTransition } from "react";
import { AddExpenseDialog } from "../../../components/add-expense-dialog";
import { BulkBar } from "../../../components/bulk-bar";
import { CategoryFilter } from "../../../components/category-filter";
import { CategoryTile } from "../../../components/category-tile";
import { DescriptionDrawer } from "../../../components/description-drawer";
import { EditableCategory } from "../../../components/editable-category";
import { EditableDate } from "../../../components/editable-date";
import { EditableDescription } from "../../../components/editable-description";
import { EditableText } from "../../../components/editable-text";
import { ExpandingSearch } from "../../../components/expanding-search";
import { type RowAction, RowActions } from "../../../components/row-actions";
import { useMediaQuery } from "../../../hooks/use-media-query";
import { useRowSelection } from "../../../hooks/use-row-selection";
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
		rowGap: space.md,
	},
	title: {
		color: color.ink,
		fontSize: font.sizeHeading,
		fontWeight: font.weightSemibold,
		lineHeight: font.leadingTight,
	},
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
	tabCount: { color: color.inkFaint, fontVariantNumeric: "tabular-nums" },
	ledger: { fontVariantNumeric: "tabular-nums", marginTop: space.md },
	ledgerInner: { minWidth: { default: 860, "@media (max-width: 720px)": 0 } },
	pending: { opacity: 0.6, transition: `opacity ${motion.fast}` },
	row: {
		alignItems: "center",
		columnGap: { default: space.md, "@media (max-width: 720px)": space.sm },
		display: "grid",
		gridTemplateColumns: {
			default: "16px 32px minmax(0, 1.2fr) minmax(0, 1fr) 88px 80px 104px 96px 28px",
			"@media (max-width: 720px)": "16px 32px minmax(0, 1fr) max-content 28px",
		},
		paddingInline: { default: space.md, "@media (max-width: 720px)": space.sm },
	},
	wideOnly: { display: { default: "inline", "@media (max-width: 720px)": "none" } },
	line: { paddingBlock: { default: 0, "@media (max-width: 720px)": space.xxs } },
	headExpense: { gridColumn: "2 / 4" },
	headAmount: { textAlign: "right" },
	select: { gridRow: { default: "auto", "@media (max-width: 720px)": "1 / 3" } },
	tile: { gridRow: { default: "auto", "@media (max-width: 720px)": "1 / 3" } },
	nameCell: {
		alignItems: "center",
		display: "flex",
		gap: space.xs,
		minWidth: 0,
	},
	name: { color: color.ink, fontWeight: font.weightMedium },
	pausedIcon: { color: color.warning, display: "inline-flex", flexShrink: 0 },
	soft: { color: color.inkSoft, whiteSpace: "nowrap" },
	details: {
		alignItems: "center",
		display: { default: "contents", "@media (max-width: 720px)": "flex" },
		gap: space.sm,
		gridColumn: "3 / -1",
		gridRow: 2,
	},
	amount: {
		color: color.ink,
		fontWeight: font.weightSemibold,
		justifySelf: "end",
		textAlign: "right",
	},
	empty: {
		alignItems: "center",
		display: "flex",
		flexDirection: "column",
		gap: space.xs,
		paddingBlock: space.xxl,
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
	dialog: { width: 420 },
	dialogBody: { gap: space.xs, padding: space.md, paddingBlockEnd: 0 },
	dialogText: { color: color.inkSoft, lineHeight: font.leadingNormal },
});

type Recurring = {
	id: number;
	name: string;
	description: string;
	category: string;
	frequency: string;
	nextDate: Date;
	amount: number;
	paused: boolean;
};

const initial: Recurring[] = [
	{ id: 1, name: "StreamBox", description: "Streaming plan", category: "Lifestyle", frequency: "Monthly", nextDate: new Date(2026, 7, 28), amount: 4500, paused: false },
	{ id: 2, name: "Urban Apartments", description: "Rent", category: "Housing", frequency: "Monthly", nextDate: new Date(2026, 8, 1), amount: 180000, paused: false },
	{ id: 3, name: "Fibrelink Internet", description: "Home broadband", category: "Utilities", frequency: "Monthly", nextDate: new Date(2026, 8, 3), amount: 22000, paused: false },
	{ id: 4, name: "Pulse Gym", description: "Membership", category: "Lifestyle", frequency: "Monthly", nextDate: new Date(2026, 8, 6), amount: 25000, paused: false },
	{ id: 5, name: "CityRide Plus", description: "Ride pass", category: "Transport", frequency: "Monthly", nextDate: new Date(2026, 8, 10), amount: 3500, paused: true },
];

const naira = new Intl.NumberFormat("en-NG", {
	style: "currency",
	currency: "NGN",
	maximumFractionDigits: 0,
});

type Filter = "all" | "active" | "paused";
type Confirm = { kind: "pause" | "stop"; items: Recurring[] } | null;

export const Route = createFileRoute("/_app/recurring/")({
	validateSearch: (search): { category?: string[] } => ({
		category: Array.isArray(search.category) ? search.category.map(String) : undefined,
	}),
	component: RecurringPage,
});

function RecurringPage() {
	const { category = [] } = Route.useSearch();
	const navigate = Route.useNavigate();
	const [items, setItems] = useState(initial);
	const [filter, setFilter] = useState<Filter>("all");
	const [query, setQuery] = useState("");
	const [confirm, setConfirm] = useState<Confirm>(null);
	const [confirmOpen, setConfirmOpen] = useState(false);
	const [describing, setDescribing] = useState<Recurring | null>(null);
	const [descriptionOpen, setDescriptionOpen] = useState(false);
	const descriptionHidden = useMediaQuery("(max-width: 1248px)");
	const [expenseDialogOpen, setExpenseDialogOpen] = useState(false);
	const [isPending, startFilter] = useTransition();
	const deferredQuery = useDeferredValue(query);

	const inCategory = items.filter((item) => category.length === 0 || category.includes(item.category));
	const visible = inCategory
		.filter((item) => filter === "all" || (filter === "paused") === item.paused)
		.filter((item) =>
			`${item.name} ${item.description}`.toLowerCase().includes(deferredQuery.trim().toLowerCase()),
		);

	const { selected, allSelected, someSelected, toggleAll, toggleRow, clear } = useRowSelection(
		visible.map((item) => item.id),
	);
	const chosen = visible.filter((item) => selected.includes(item.id));
	const chosenActive = chosen.filter((item) => !item.paused);
	const toast = useToast();

	const confirmItems = confirm?.items ?? [];
	let confirmName = `${confirmItems.length} expenses`;
	let pauseText = `${confirmName} won't be added until you resume them. Nothing is deleted.`;
	if (confirmItems.length === 1) {
		const [item] = confirmItems;
		confirmName = item.name;
		pauseText = `${item.name} won't be added on ${format(item.nextDate, "MMM d")} or after until you resume it. Nothing is deleted.`;
	}

	const tabs: { id: Filter; label: string; count: number }[] = [
		{ id: "all", label: "All", count: inCategory.length },
		{ id: "active", label: "Active", count: inCategory.filter((item) => !item.paused).length },
		{ id: "paused", label: "Paused", count: inCategory.filter((item) => item.paused).length },
	];

	function changeCategory(next: string[]) {
		startFilter(() => {
			navigate({ search: { category: next }, resetScroll: false });
		});
	}

	function rowActions(item: Recurring) {
		const actions: RowAction[] = [];
		if (descriptionHidden) {
			actions.push({
				label: "Edit description",
				icon: <Pencil size={16} />,
				onClick: () => {
					setDescribing(item);
					setDescriptionOpen(true);
				},
			});
		}
		if (item.paused) {
			actions.push({
				label: "Resume",
				icon: <CirclePlay size={16} />,
				onClick: () => updateItem(item.id, { paused: false }),
			});
		} else {
			actions.push({
				label: "Pause",
				icon: <CirclePause size={16} />,
				onClick: () => askConfirm("pause", [item]),
			});
		}
		actions.push({
			label: "Stop",
			icon: <CircleStop size={16} />,
			destructive: true,
			onClick: () => askConfirm("stop", [item]),
		});
		return actions;
	}

	function updateItem(id: number, changes: Partial<Recurring>) {
		setItems((previous) => previous.map((item) => (item.id === id ? { ...item, ...changes } : item)));
	}

	function askConfirm(kind: "pause" | "stop", chosenItems: Recurring[]) {
		setConfirm({ kind, items: chosenItems });
		setConfirmOpen(true);
	}

	function moveChosen(next: string) {
		for (const item of chosen) updateItem(item.id, { category: next });
		toast.add({ title: `${chosen.length} ${chosen.length === 1 ? "expense" : "expenses"} moved to ${next}` });
		clear();
	}

	function resumeChosen() {
		for (const item of chosen) updateItem(item.id, { paused: false });
		clear();
	}

	function applyConfirm() {
		if (!confirm) return;
		if (confirm.kind === "pause") {
			for (const item of confirm.items) updateItem(item.id, { paused: true });
		} else {
			setItems((previous) => previous.filter((item) => !confirm.items.includes(item)));
		}
		clear();
		setConfirmOpen(false);
	}

	return (
		<>
			<header {...stylex.props(styles.header)}>
				<h1 {...stylex.props(styles.title)}>Recurring</h1>
				<Button size="sm" type="button" onClick={() => setExpenseDialogOpen(true)}>
					<Plus size={16} /> Add expense
				</Button>
				<AddExpenseDialog open={expenseDialogOpen} onOpenChange={setExpenseDialogOpen} />
			</header>
			<div {...stylex.props(page.root)}>
				{items.length === 0 ? (
					<section {...stylex.props(styles.empty)}>
						<span {...stylex.props(styles.emptyIcon)}>
							<Repeat size={18} />
						</span>
						<strong {...stylex.props(styles.emptyTitle)}>No recurring expenses yet</strong>
						<p {...stylex.props(styles.emptyCopy)}>
							Recurring expenses will appear here once you mark an expense as repeating.
						</p>
					</section>
				) : (
					<>
						<div {...stylex.props(styles.controls)}>
							<Tabs aria-label="Recurring filter" fillOnMobile value={filter} onValueChange={(next) => startFilter(() => setFilter(next))}>
								{tabs.map((tab) => (
									<Tab key={tab.id} value={tab.id}>
										{tab.label} <span {...stylex.props(styles.tabCount)}>{tab.count}</span>
									</Tab>
								))}
							</Tabs>
							<div {...stylex.props(styles.filters)} role="group" aria-label="Filters">
								<CategoryFilter selected={category} onChange={changeCategory} />
								<ExpandingSearch label="Search recurring" value={query} onChange={setQuery} />
							</div>
						</div>

						<div {...stylex.props(styles.ledger, table.scroller)} role="table" aria-label="Recurring expenses">
							<div {...stylex.props(styles.ledgerInner, (isPending || query !== deferredQuery) && styles.pending)}>
								<div {...stylex.props(styles.row, table.head)} role="row">
									<Checkbox
										aria-label="Select all recurring expenses"
										checked={allSelected}
										indeterminate={someSelected}
										onCheckedChange={toggleAll}
									/>
									<span {...stylex.props(styles.headExpense)}>Expense</span>
									<span {...stylex.props(styles.wideOnly)}>Description</span>
									<span {...stylex.props(styles.wideOnly)}>Category</span>
									<span {...stylex.props(styles.wideOnly)}>Frequency</span>
									<span {...stylex.props(styles.wideOnly)}>Next payment</span>
									<span {...stylex.props(styles.headAmount)}>Amount</span>
									<span />
								</div>

								{visible.length === 0 && (
									<div {...stylex.props(styles.empty)}>
										<strong {...stylex.props(styles.emptyTitle)}>No recurring expenses found</strong>
										<span {...stylex.props(styles.emptyCopy)}>Try a different search or filter.</span>
									</div>
								)}

								{visible.map((item) => (
									<div
										{...stylex.props(
											styles.row,
											table.line,
											styles.line,
											selected.includes(item.id) && table.lineSelected,
										)}
										key={item.id}
										role="row"
									>
										<Checkbox
											aria-label={`Select ${item.name}`}
											checked={selected.includes(item.id)}
											onCheckedChange={() => toggleRow(item.id)}
											sx={styles.select}
										/>
										<CategoryTile category={item.category} sx={styles.tile} />
										<span {...stylex.props(styles.nameCell)}>
											<EditableText
												label="Name"
												value={item.name}
												onSave={(name) => updateItem(item.id, { name })}
												sx={styles.name}
											/>
											{item.paused && (
												<span {...stylex.props(styles.pausedIcon)} role="img" aria-label="Paused">
													<CirclePause size={16} />
												</span>
											)}
										</span>
										<EditableDescription
											label={`Description of ${item.name}`}
											value={item.description}
											onSave={(description) => updateItem(item.id, { description })}
											sx={styles.wideOnly}
										/>
										<div {...stylex.props(styles.details)}>
											<EditableCategory
												label={`Category of ${item.name}`}
												value={item.category}
												onChange={(next) => updateItem(item.id, { category: next })}
											/>
											<span {...stylex.props(styles.soft)}>{item.frequency}</span>
											{item.paused ? (
												<span {...stylex.props(styles.soft)}>—</span>
											) : (
												<EditableDate
													label={`Next payment of ${item.name}`}
													value={item.nextDate}
													onChange={(nextDate) => updateItem(item.id, { nextDate })}
												/>
											)}
										</div>
										<EditableText
											label={`Amount of ${item.name}`}
											value={naira.format(item.amount)}
											onSave={(text) => {
												const amount = Number(text.replace(/[^\d.]/g, ""));
												if (amount > 0) updateItem(item.id, { amount });
											}}
											inputMode="decimal"
											sx={styles.amount}
										/>
										<RowActions name={item.name} actions={rowActions(item)} />
									</div>
								))}
							</div>
						</div>
					</>
				)}

				{describing && (
					<DescriptionDrawer
						open={descriptionOpen}
						onOpenChange={setDescriptionOpen}
						value={describing.description}
						onSave={(description) => updateItem(describing.id, { description })}
					/>
				)}

				<AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
					<DialogContent sx={styles.dialog}>
						<DialogBody sx={styles.dialogBody}>
							<DialogTitle>
								{confirm?.kind === "stop" ? "Stop" : "Pause"} {confirmName}?
							</DialogTitle>
							<DialogDescription sx={styles.dialogText}>
								{confirm?.kind === "stop"
									? `${confirmName} will stop repeating and be removed from this list. Expenses already added are kept.`
									: pauseText}
							</DialogDescription>
						</DialogBody>
						<DialogFooter>
							<DialogClose render={<Button variant="secondary" size="sm" type="button" />}>Cancel</DialogClose>
							<Button
								size="sm"
								type="button"
								variant={confirm?.kind === "stop" ? "danger" : "primary"}
								onClick={applyConfirm}
							>
								{confirm?.kind === "stop" ? "Stop" : "Pause"}
							</Button>
						</DialogFooter>
					</DialogContent>
				</AlertDialog>
			</div>
			{chosen.length > 0 && (
				<BulkBar
					items={chosen}
					actions={[
						chosenActive.length > 0
							? { label: "Pause", icon: <CirclePause size={16} />, onClick: () => askConfirm("pause", chosenActive) }
							: { label: "Resume", icon: <CirclePlay size={16} />, onClick: resumeChosen },
						{
							label: "Stop",
							icon: <CircleStop size={16} />,
							destructive: true,
							onClick: () => askConfirm("stop", chosen),
						},
					]}
					onCategoryChange={moveChosen}
					onClear={clear}
				/>
			)}
		</>
	);
}
