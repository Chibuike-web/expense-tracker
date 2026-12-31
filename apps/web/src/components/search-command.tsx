import {
	Autocomplete,
	AutocompleteClear,
	AutocompleteCollection,
	AutocompleteEmpty,
	AutocompleteGroup,
	AutocompleteGroupLabel,
	AutocompleteInput,
	AutocompleteItem,
	AutocompleteList,
	Button,
	DialogPrimitive,
	Drawer,
	DrawerPopup,
	DrawerTrigger,
} from "@expensetracker/ui";
import { linkOptions, useNavigate } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { format } from "date-fns";
import {
	ArrowDown,
	ArrowUp,
	Bell,
	CornerDownLeft,
	Gauge,
	Plus,
	Search,
	Settings,
	X,
} from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { type ReactElement, type ReactNode, type RefObject, useRef, useState } from "react";
import { categories } from "../categories";
import { type Expense, expenses } from "../expenses";
import { mainPages } from "../main-pages";
import { settings } from "../settings-pages";
import { useMediaQuery } from "../hooks/use-media-query";
import { color, font, layer, radius, shadow, size, space } from "../tokens.stylex";
import { sheet } from "../ui-styles";
import { AddExpenseDialog } from "./add-expense-dialog";

const styles = stylex.create({
	backdrop: { backgroundColor: color.overlay, inset: 0, position: "fixed", zIndex: layer.backdrop },
	popup: {
		color: color.ink,
		left: space.xs,
		position: "fixed",
		top: `calc(${size.controlXl} + ${space.md})`,
		width: size.searchDialogWidth,
		zIndex: layer.popup,
		":focus": { outlineStyle: "none" },
	},
	surface: {
		backgroundColor: color.surfaceRaised,
		borderColor: color.line,
		borderStyle: "solid",
		borderWidth: 1,
		boxShadow: shadow.menu,
		inset: 0,
		position: "absolute",
	},
	content: { position: "relative" },
	drawer: { height: `calc(100% - max(${space.md}, env(safe-area-inset-top)))` },
	inputRow: {
		alignItems: "center",
		borderBottomColor: color.line,
		borderBottomStyle: "solid",
		borderBottomWidth: 1,
		display: "flex",
		gap: space.xs,
		height: 56,
		paddingInlineEnd: space.sm,
		paddingInlineStart: space.md,
	},
	inputField: { alignItems: "center", display: "flex", flex: 1, height: "100%", position: "relative" },
	searchIcon: { color: color.sidebarMuted, display: "flex", flexShrink: 0 },
	input: { flex: 1, height: "100%" },
	placeholder: {
		color: color.sidebarMuted,
		fontSize: font.sizeBase,
		fontWeight: font.weightMedium,
		left: 0,
		lineHeight: font.lineMd,
		pointerEvents: "none",
		position: "absolute",
		top: `calc(50% - ${font.lineMd} / 2)`,
	},
	clear: { color: color.inkSoft, minHeight: size.controlXs, paddingInline: space.xs },
	close: { color: color.ink },
	emptyTitle: { color: color.ink, display: "block", fontWeight: font.weightSemibold },
	empty: {
		color: color.inkFaint,
		fontSize: font.sizeBase,
		lineHeight: font.leadingNormal,
		margin: 0,
		paddingBlock: space.xxl,
		textAlign: "center",
	},
	list: {
		display: "flex",
		flexDirection: "column",
		gap: space.xs,
		maxHeight: { default: "min(460px, calc(100dvh - 220px))", "@media (max-width: 720px)": "calc(100dvh - 96px)" },
		overflowY: "auto",
		overscrollBehavior: "contain",
		paddingBlockEnd: space.md,
		paddingInline: space.xs,
		scrollPaddingBlock: space.xs,
	},
	groupLabel: {
		lineHeight: font.lineMd,
		paddingBlockEnd: space.xs,
		paddingBlockStart: space.insetMd,
		paddingInline: space.xs,
	},
	item: {
		alignItems: "center",
		borderRadius: radius.xl,
		display: "flex",
		fontSize: font.sizeBase,
		gap: space.sm,
		paddingBlock: space.insetSm,
		paddingInline: space.xs,
	},
	icon: {
		alignItems: "center",
		color: color.inkSoft,
		display: "inline-flex",
		flex: `0 0 ${size.iconSm}`,
		justifyContent: "center",
	},
	dot: { borderRadius: radius.full, height: 8, width: 8 },
	label: { flexShrink: 0 },
	note: {
		color: color.inkFaint,
		flex: 1,
		minWidth: 0,
		overflow: "hidden",
		textOverflow: "ellipsis",
		whiteSpace: "nowrap",
	},
	date: { color: color.inkSoft, flexShrink: 0 },
	amount: {
		flexShrink: 0,
		fontVariantNumeric: "tabular-nums",
		fontWeight: font.weightSemibold,
		minWidth: 72,
		textAlign: "right",
	},
	footer: {
		alignItems: "center",
		borderTopColor: color.line,
		borderTopStyle: "solid",
		borderTopWidth: 1,
		color: color.inkFaint,
		display: { default: "flex", "@media (max-width: 720px)": "none" },
		fontSize: font.sizeBase,
		height: 56,
		justifyContent: "space-between",
		paddingInline: space.md,
	},
	hints: { alignItems: "center", display: "flex", gap: space.md },
	hint: { alignItems: "center", display: "flex", gap: space.xs },
	key: {
		alignItems: "center",
		backgroundColor: color.iconChip,
		borderRadius: radius.sm,
		color: color.inkSoft,
		display: "inline-flex",
		fontFamily: "inherit",
		fontSize: font.sizeBase,
		height: size.controlXs,
		justifyContent: "center",
		minWidth: size.controlXs,
		paddingInline: space.xxs,
	},
});

type Item = {
	id: string;
	label: string;
	keywords?: string;
	icon: ReactNode;
	expense?: Expense;
	link?: ReturnType<typeof linkOptions>;
};

type Group = { label: string; items: Item[] };

const pages: Item[] = [
	...mainPages.map((page) => ({ id: page.label, label: page.label, icon: <page.icon size={16} />, link: page.link })),
	{ id: "inbox", label: "Inbox", keywords: "notifications", icon: <Bell size={16} />, link: linkOptions({ to: "/inbox" }) },
	{ id: "settings", label: "Settings", icon: <Settings size={16} />, link: linkOptions({ to: "/settings" }) },
];

const settingsItems: Item[] = settings.map((setting) => ({
	id: `setting-${setting.id}`,
	label: setting.label,
	keywords: setting.keywords,
	icon: <setting.icon size={16} />,
	link: setting.link,
}));

const actions: Item[] = [
	{ id: "add-expense", label: "Add an expense", keywords: "new create", icon: <Plus size={16} /> },
	{ id: "set-budget", label: "Set a budget", keywords: "limit", icon: <Gauge size={16} />, link: linkOptions({ to: "/budgets" }) },
];

const expenseItems: Item[] = [...expenses]
	.sort((left, right) => Number(right.date) - Number(left.date))
	.map((expense) => ({
		id: `expense-${expense.id}`,
		label: expense.name,
		keywords: `${expense.description} ${expense.category}`,
		icon: <span {...stylex.props(styles.dot, categories.find((category) => category.label === expense.category)?.dot)} />,
		expense,
		link: linkOptions({ to: "/expenses", search: { page: 1, q: expense.name } }),
	}));

const naira = new Intl.NumberFormat("en-NG", {
	style: "currency",
	currency: "NGN",
	maximumFractionDigits: 0,
});

// The panel grows out of the sidebar's search bar, and both boxes are only known at
// runtime, which CSS transitions can't measure. The surface is empty because it is
// scaled while it moves, which would squash anything inside it.
type SearchPopoverProps = {
	trigger: ReactElement;
	open: boolean;
	onOpenChange: (open: boolean) => void;
};

export function SearchPopover({ trigger, open, onOpenChange }: SearchPopoverProps) {
	const inputRef = useRef<HTMLInputElement>(null);
	const [addOpen, setAddOpen] = useState(false);

	return (
		<MotionConfig transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }} reducedMotion="user">
			<DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
				<DialogPrimitive.Trigger render={trigger} />
				<DialogPrimitive.Portal keepMounted>
					<AnimatePresence>
						{open && (
							<DialogPrimitive.Backdrop
								key="backdrop"
								{...stylex.props(styles.backdrop)}
								render={
									<motion.div
										initial={{ opacity: 0 }}
										animate={{ opacity: 1 }}
										exit={{ opacity: 0 }}
									/>
								}
							/>
						)}
						{open && (
							<DialogPrimitive.Popup
								key="popup"
								{...stylex.props(styles.popup)}
								initialFocus={inputRef}
								aria-label="Search"
								render={<motion.div exit={{ opacity: 0, transition: { ease: "easeIn" } }} />}
							>
								<motion.div
									{...stylex.props(styles.surface)}
									layoutId="search-surface"
									style={{ borderRadius: 20 }}
								/>
								<motion.div
									{...stylex.props(styles.content)}
									initial={{ opacity: 0 }}
									animate={{ opacity: 1, transition: { delay: 0.15, duration: 0.1 } }}
									exit={{ opacity: 0, transition: { duration: 0.1 } }}
								>
									<SearchPanel
										inputRef={inputRef}
										onAddExpense={() => setAddOpen(true)}
										onClose={() => onOpenChange(false)}
									/>
								</motion.div>
							</DialogPrimitive.Popup>
						)}
					</AnimatePresence>
				</DialogPrimitive.Portal>
			</DialogPrimitive.Root>
			<AddExpenseDialog open={addOpen} onOpenChange={setAddOpen} />
		</MotionConfig>
	);
}

export function SearchDrawer({ trigger }: { trigger: ReactElement }) {
	const [open, setOpen] = useState(false);
	const [addOpen, setAddOpen] = useState(false);
	const inputRef = useRef<HTMLInputElement>(null);
	const isMobile = useMediaQuery("(max-width: 720px)");

	// The drawer is portaled, so hiding the top bar at desktop widths does not close it.
	if (open && !isMobile) setOpen(false);

	return (
		<>
			<Drawer open={open} onOpenChange={setOpen}>
				<DrawerTrigger render={trigger} />
				<DrawerPopup initialFocus={inputRef} aria-label="Search" sx={styles.drawer}>
					<SearchPanel
						inputRef={inputRef}
						inDrawer
						onAddExpense={() => setAddOpen(true)}
						onClose={() => setOpen(false)}
					/>
				</DrawerPopup>
			</Drawer>
			<AddExpenseDialog open={addOpen} onOpenChange={setAddOpen} />
		</>
	);
}

type SearchPanelProps = {
	inputRef: RefObject<HTMLInputElement | null>;
	inDrawer?: boolean;
	onAddExpense: () => void;
	onClose: () => void;
};

function SearchPanel({ inputRef, inDrawer, onAddExpense, onClose }: SearchPanelProps) {
	const navigate = useNavigate();
	const [query, setQuery] = useState("");

	const groups: Group[] = [
		query === ""
			? { label: "Recent expenses", items: expenseItems.slice(0, 3) }
			: { label: "Expenses", items: expenseItems },
		{ label: "Quick actions", items: actions },
		{ label: "Go to", items: pages },
	];
	if (query !== "") groups.push({ label: "Settings", items: settingsItems });

	return (
		<Autocomplete
			open
			inline
			items={groups}
			itemToStringValue={(item) => item.label}
			filter={(item, text) =>
				`${item.label} ${item.keywords ?? ""}`.toLowerCase().includes(text.trim().toLowerCase())
			}
			autoHighlight="always"
			keepHighlight
			onValueChange={setQuery}
		>
			<div {...stylex.props(styles.inputRow, inDrawer && sheet.drawerHeader)}>
				<span {...stylex.props(styles.searchIcon)} aria-hidden="true">
					<Search size={16} />
				</span>
				<div {...stylex.props(styles.inputField)}>
					<AutocompleteInput ref={inputRef} sx={styles.input} aria-label="Search" />
					{query === "" && (
						<span {...stylex.props(styles.placeholder)} aria-hidden="true">
							Search expenses or pages
						</span>
					)}
				</div>
				<AutocompleteClear render={<Button variant="ghost" size="sm" sx={styles.clear} />}>
					Clear
				</AutocompleteClear>
				<Button
					variant="ghost"
					size="iconSm"
					sx={styles.close}
					aria-label="Close search"
					onClick={onClose}
				>
					<X size={16} />
				</Button>
			</div>

			<AutocompleteEmpty>
				<p {...stylex.props(styles.empty)}>
					<strong {...stylex.props(styles.emptyTitle)}>No results for “{query}”</strong>
					Try a name, a note or a category.
				</p>
			</AutocompleteEmpty>

			<AutocompleteList sx={styles.list}>
				{(group: Group) => (
					<AutocompleteGroup key={group.label} items={group.items}>
						<AutocompleteGroupLabel sx={styles.groupLabel}>{group.label}</AutocompleteGroupLabel>
						<AutocompleteCollection>
							{(item: Item) => (
								<AutocompleteItem
									key={item.id}
									value={item}
									sx={styles.item}
									onClick={() => {
										onClose();
										if (item.link) navigate(item.link);
										else onAddExpense();
									}}
								>
									<span {...stylex.props(styles.icon)}>{item.icon}</span>
									<span {...stylex.props(styles.label)}>{item.label}</span>
									{item.expense && (
										<>
											<span {...stylex.props(styles.note)}>{item.expense.description}</span>
											<span {...stylex.props(styles.date)}>{format(item.expense.date, "MMM d")}</span>
											<span {...stylex.props(styles.amount)}>{naira.format(item.expense.amount)}</span>
										</>
									)}
								</AutocompleteItem>
							)}
						</AutocompleteCollection>
					</AutocompleteGroup>
				)}
			</AutocompleteList>

			<div {...stylex.props(styles.footer)} aria-hidden="true">
				<span {...stylex.props(styles.hint)}>
					<kbd {...stylex.props(styles.key)}>
						<ArrowDown size={14} />
					</kbd>
					<kbd {...stylex.props(styles.key)}>
						<ArrowUp size={14} />
					</kbd>
					Navigate
				</span>
				<span {...stylex.props(styles.hints)}>
					<span {...stylex.props(styles.hint)}>
						<kbd {...stylex.props(styles.key)}>
							<CornerDownLeft size={14} />
						</kbd>
						Select
					</span>
					<span {...stylex.props(styles.hint)}>
						<kbd {...stylex.props(styles.key)}>esc</kbd>
						Close
					</span>
				</span>
			</div>
		</Autocomplete>
	);
}
