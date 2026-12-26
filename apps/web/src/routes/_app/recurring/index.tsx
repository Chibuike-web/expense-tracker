import {
	Button,
	Checkbox,
	Dialog,
	DialogBody,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@expensetracker/ui";
import { createFileRoute } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { format } from "date-fns";
import {
	CalendarClock,
	Calendar,
	ChartPie,
	CircleCheck,
	CirclePause,
	CirclePlay,
	CircleStop,
	MoreHorizontal,
	Pencil,
	Plus,
	Repeat,
	Search,
	X,
} from "lucide-react";
import { useDeferredValue, useState, useTransition } from "react";
import { AddExpenseDialog } from "../../../components/add-expense-dialog";
import { CategoryFilter } from "../../../components/category-filter";
import { DescriptionDrawer } from "../../../components/description-drawer";
import { EditableCategory } from "../../../components/editable-category";
import { EditableDate } from "../../../components/editable-date";
import { EditableDescription } from "../../../components/editable-description";
import { EditableText } from "../../../components/editable-text";
import { FilterPill } from "../../../components/filter-pill";
import { useMediaQuery } from "../../../hooks/use-media-query";
import { useRowSelection } from "../../../hooks/use-row-selection";
import { page, tag } from "../../../ui-styles";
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
		rowGap: space.md,
	},
	title: {
		color: color.ink,
		fontSize: font.sizeHeading,
		fontWeight: font.weightSemibold,
		lineHeight: font.leadingTight,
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
		borderRadius: radius.full,
		display: "flex",
		gap: space.xxxs,
		padding: space.xxxs,
		width: { default: "auto", "@media (max-width: 720px)": "100%" },
	},
	tab: {
		alignItems: "center",
		backgroundColor: "transparent",
		borderRadius: radius.full,
		borderWidth: 0,
		color: color.inkFaint,
		cursor: "pointer",
		display: "inline-flex",
		flexBasis: { default: "auto", "@media (max-width: 720px)": 0 },
		flexGrow: { default: 0, "@media (max-width: 720px)": 1 },
		fontFamily: "inherit",
		fontSize: font.sizeBase,
		fontWeight: font.weightMedium,
		gap: 6,
		height: size.controlMd,
		justifyContent: "center",
		paddingInline: space.sm,
	},
	tabActive: {
		backgroundColor: color.surfaceSelected,
		boxShadow: shadow.tab,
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
		boxShadow: { default: "none", ":focus-within": shadow.focusRing },
		color: color.inkFaint,
		display: "inline-flex",
		gap: space.xs,
		height: size.controlLg,
		minWidth: 0,
		paddingInline: space.sm,
		width: { default: 240, "@media (max-width: 720px)": "100%" },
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
	pending: { opacity: 0.6, transition: `opacity ${motion.fast}` },
	row: {
		alignItems: "center",
		columnGap: { default: space.md, "@container (max-width: 880px)": space.sm },
		display: "grid",
		gridTemplateColumns: {
			default: "16px minmax(0, 1fr) minmax(0, 1fr) 104px 80px 96px 88px 96px 28px",
			"@container (max-width: 880px)": "16px max-content max-content minmax(0, 1fr) max-content 28px",
		},
		paddingInline: { default: space.lg, "@container (max-width: 880px)": space.md },
	},
	wideOnly: { display: { default: "inline", "@container (max-width: 880px)": "none" } },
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
		minHeight: 56,
		paddingBlock: { default: 0, "@container (max-width: 880px)": space.xxs },
	},
	lineGrey: { backgroundColor: color.surfaceMuted },
	headExpense: { gridColumn: { default: "auto", "@container (max-width: 880px)": "2 / 5" } },
	headAmount: { textAlign: "right" },
	name: {
		color: color.ink,
		fontWeight: font.weightMedium,
		gridColumn: { default: "auto", "@container (max-width: 880px)": "2 / 5" },
	},
	soft: { color: color.inkSoft, whiteSpace: "nowrap" },
	frequency: {
		gridColumn: { default: "auto", "@container (max-width: 880px)": "3" },
		gridRow: { default: "auto", "@container (max-width: 880px)": "2" },
	},
	next: {
		gridColumn: { default: "auto", "@container (max-width: 880px)": "4" },
		gridRow: { default: "auto", "@container (max-width: 880px)": "2" },
	},
	status: {
		gridColumn: { default: "auto", "@container (max-width: 880px)": "5" },
		gridRow: { default: "auto", "@container (max-width: 880px)": "2" },
		justifySelf: { default: "start", "@container (max-width: 880px)": "end" },
	},
	category: {
		gridColumn: { default: "auto", "@container (max-width: 880px)": "2" },
		gridRow: { default: "auto", "@container (max-width: 880px)": "2" },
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
	dialogBody: { padding: space.md },
	dialogText: { color: color.inkSoft, lineHeight: font.leadingNormal },
	menuIcon: { color: color.inkSoft, display: "inline-flex" },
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
type Confirm = { kind: "pause" | "stop"; item: Recurring } | null;

export const Route = createFileRoute("/_app/recurring/")({
	validateSearch: (search): { category?: string } => ({
		category: typeof search.category === "string" ? search.category : undefined,
	}),
	component: RecurringPage,
});

function RecurringPage() {
	const { category } = Route.useSearch();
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

	const active = items.filter((item) => !item.paused);
	const monthlyTotal = active.reduce((sum, item) => sum + item.amount, 0);
	const [nextPayment] = [...active].sort((left, right) => left.nextDate.getTime() - right.nextDate.getTime());
	const dueNext = active.filter((item) => item.nextDate.getMonth() === 8);

	const inCategory = items.filter(
		(item) => !category || item.category.toLowerCase() === category.toLowerCase(),
	);
	const visible = inCategory
		.filter((item) => filter === "all" || (filter === "paused") === item.paused)
		.filter((item) =>
			`${item.name} ${item.description}`.toLowerCase().includes(deferredQuery.trim().toLowerCase()),
		);

	const { selected, allSelected, someSelected, toggleAll, toggleRow } = useRowSelection(
		visible.map((item) => item.id),
	);

	const tabs: { id: Filter; label: string; count: number }[] = [
		{ id: "all", label: "All", count: inCategory.length },
		{ id: "active", label: "Active", count: inCategory.filter((item) => !item.paused).length },
		{ id: "paused", label: "Paused", count: inCategory.filter((item) => item.paused).length },
	];

	function changeCategory(value: string) {
		startFilter(() => {
			navigate({ search: { category: value || undefined } });
		});
	}

	function updateItem(id: number, changes: Partial<Recurring>) {
		setItems((previous) => previous.map((item) => (item.id === id ? { ...item, ...changes } : item)));
	}

	function applyConfirm() {
		if (!confirm) return;
		if (confirm.kind === "pause") updateItem(confirm.item.id, { paused: true });
		else setItems((previous) => previous.filter((item) => item.id !== confirm.item.id));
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
						<section {...stylex.props(styles.strip)} aria-label="Recurring summary">
							<div {...stylex.props(styles.tile)}>
								<span {...stylex.props(styles.tileLabel)}>
									Monthly total
									<Repeat size={15} />
								</span>
								<strong {...stylex.props(styles.tileValue)}>{naira.format(monthlyTotal)}</strong>
							</div>
							<div {...stylex.props(styles.tile)}>
								<span {...stylex.props(styles.tileLabel)}>
									Next payment
									<CalendarClock size={15} />
								</span>
								<strong {...stylex.props(styles.tileValue)}>
									{nextPayment ? naira.format(nextPayment.amount) : "—"}
									{nextPayment && (
										<span {...stylex.props(styles.tileNote)}>
											{nextPayment.name}, {format(nextPayment.nextDate, "MMM d")}
										</span>
									)}
								</strong>
							</div>
							<div {...stylex.props(styles.tile)}>
								<span {...stylex.props(styles.tileLabel)}>
									Due in September
									<Calendar size={15} />
								</span>
								<strong {...stylex.props(styles.tileValue)}>
									{naira.format(dueNext.reduce((sum, item) => sum + item.amount, 0))}
								</strong>
							</div>
							<div {...stylex.props(styles.tile)}>
								<span {...stylex.props(styles.tileLabel)}>
									Share of August spending
									<ChartPie size={15} />
								</span>
								<strong {...stylex.props(styles.tileValue)}>
									{Math.round((monthlyTotal / 428500) * 100)}%
								</strong>
							</div>
						</section>

						<div {...stylex.props(styles.controls)}>
							<div {...stylex.props(styles.tabs)} role="tablist" aria-label="Recurring filter">
								{tabs.map((tab) => (
									<button
										{...stylex.props(styles.tab, filter === tab.id && styles.tabActive)}
										aria-selected={filter === tab.id}
										key={tab.id}
										role="tab"
										type="button"
										onClick={() => startFilter(() => setFilter(tab.id))}
									>
										{tab.label} <span {...stylex.props(styles.tabCount)}>{tab.count}</span>
									</button>
								))}
							</div>
							<div {...stylex.props(styles.finders)}>
								<label {...stylex.props(styles.search)}>
									<Search size={15} />
									<input
										{...stylex.props(styles.searchInput)}
										aria-label="Search recurring"
										placeholder="Search recurring"
										value={query}
										onChange={(event) => setQuery(event.target.value)}
									/>
								</label>
								<CategoryFilter value={category?.toLowerCase() ?? ""} onChange={changeCategory} />
							</div>
						</div>

						{category && <FilterPill category={category} onRemove={() => changeCategory("")} />}

						<div {...stylex.props(styles.ledger)} role="table" aria-label="Recurring expenses">
							<div {...stylex.props((isPending || query !== deferredQuery) && styles.pending)}>
								<div {...stylex.props(styles.row, styles.head)} role="row">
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
									<span {...stylex.props(styles.wideOnly)}>Status</span>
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
											styles.line,
											selected.includes(item.id) && styles.lineGrey,
										)}
										key={item.id}
										role="row"
									>
										<Checkbox
											aria-label={`Select ${item.name}`}
											checked={selected.includes(item.id)}
											onCheckedChange={() => toggleRow(item.id)}
										/>
										<EditableText
											label="Name"
											value={item.name}
											onSave={(name) => updateItem(item.id, { name })}
											sx={styles.name}
										/>
										<EditableDescription
											label={`Description of ${item.name}`}
											value={item.description}
											onSave={(description) => updateItem(item.id, { description })}
											sx={styles.wideOnly}
										/>
										<EditableCategory
											label={`Category of ${item.name}`}
											value={item.category}
											onChange={(next) => updateItem(item.id, { category: next })}
											sx={styles.category}
										/>
										<span {...stylex.props(styles.soft, styles.frequency)}>{item.frequency}</span>
										{item.paused ? (
											<span {...stylex.props(styles.soft, styles.next)}>—</span>
										) : (
											<EditableDate
												label={`Next payment of ${item.name}`}
												value={item.nextDate}
												onChange={(nextDate) => updateItem(item.id, { nextDate })}
												sx={styles.next}
											/>
										)}
										<span {...stylex.props(styles.status, !item.paused && styles.wideOnly)}>
											{item.paused ? (
												<span {...stylex.props(tag.base, tag.pill, tag.warning)}>
													<CirclePause size={13} /> Paused
												</span>
											) : (
												<span {...stylex.props(tag.base, tag.pill, tag.positive)}>
													<CircleCheck size={13} /> Active
												</span>
											)}
										</span>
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
										<DropdownMenu>
											<DropdownMenuTrigger
												render={<Button variant="ghost" size="iconSm" type="button" />}
												aria-label={`Actions for ${item.name}`}
											>
												<MoreHorizontal size={16} />
											</DropdownMenuTrigger>
											<DropdownMenuContent align="end" sideOffset={4}>
												{descriptionHidden && (
													<DropdownMenuItem
														onClick={() => {
															setDescribing(item);
															setDescriptionOpen(true);
														}}
													>
														<span {...stylex.props(styles.menuIcon)}>
															<Pencil size={16} />
														</span>
														Edit description
													</DropdownMenuItem>
												)}
												{item.paused ? (
													<DropdownMenuItem onClick={() => updateItem(item.id, { paused: false })}>
														<span {...stylex.props(styles.menuIcon)}>
															<CirclePlay size={16} />
														</span>
														Resume
													</DropdownMenuItem>
												) : (
													<DropdownMenuItem
														onClick={() => {
															setConfirm({ kind: "pause", item });
															setConfirmOpen(true);
														}}
													>
														<span {...stylex.props(styles.menuIcon)}>
															<CirclePause size={16} />
														</span>
														Pause
													</DropdownMenuItem>
												)}
												<DropdownMenuSeparator />
												<DropdownMenuItem
													variant="destructive"
													onClick={() => {
														setConfirm({ kind: "stop", item });
														setConfirmOpen(true);
													}}
												>
													<CircleStop size={16} />
													Stop
												</DropdownMenuItem>
											</DropdownMenuContent>
										</DropdownMenu>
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

				<Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
					<DialogContent sx={styles.dialog}>
						<DialogHeader>
							<DialogTitle>
								{confirm?.kind === "stop" ? "Stop" : "Pause"} {confirm?.item.name}?
							</DialogTitle>
							<DialogClose render={<Button variant="ghost" size="iconSm" aria-label="Close" />}>
								<X size={14} />
							</DialogClose>
						</DialogHeader>
						<DialogBody sx={styles.dialogBody}>
							<DialogDescription sx={styles.dialogText}>
								{confirm?.kind === "stop"
									? `${confirm.item.name} will stop repeating and be removed from this list. Expenses already added are kept.`
									: `${confirm?.item.name} won't be added on ${confirm && format(confirm.item.nextDate, "MMM d")} or after until you resume it. Nothing is deleted.`}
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
				</Dialog>
			</div>
		</>
	);
}
