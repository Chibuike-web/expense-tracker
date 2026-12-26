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
	Drawer,
	DrawerPopup,
	DialogPrimitive,
	DrawerTrigger,
} from "@expensetracker/ui";
import { linkOptions, useNavigate } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { ArrowDown, ArrowRight, ArrowUp, CornerDownLeft, Plus, Search, X } from "lucide-react";
import { type ReactElement, type RefObject, useRef, useState } from "react";
import { useMediaQuery } from "../hooks/use-media-query";
import { color, font, layer, radius, shadow, size, space } from "../tokens.stylex";
import { sheet } from "../ui-styles";
import { AnimatePresence, MotionConfig, motion } from "motion/react";

const groups = [
	{
		label: "Go to",
		icon: ArrowRight,
		items: [
			{
				label: "Expenses",
				description: "Review and add your entries",
				link: linkOptions({ to: "/expenses", search: { page: 1 } }),
			},
			{
				label: "Reports",
				description: "See where your money goes",
				link: linkOptions({ to: "/reports" }),
			},
			{
				label: "Budgets",
				description: "Set monthly spending limits",
				link: linkOptions({ to: "/budgets" }),
			},
		],
	},
	{
		label: "Quick actions",
		icon: Plus,
		items: [
			{
				label: "Set a budget",
				description: "Cap spending for a category",
				link: linkOptions({ to: "/budgets" }),
			},
		],
	},
];

type Group = (typeof groups)[number];
type Item = Group["items"][number];

const fadeIn = stylex.keyframes({ from: { opacity: 0 } });

const styles = stylex.create({
	reveal: {
		animationDelay: "50ms",
		animationDuration: "200ms",
		animationFillMode: "backwards",
		animationName: fadeIn,
		animationTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
	},
	backdrop: { backgroundColor: color.overlay, inset: 0, position: "fixed", zIndex: layer.backdrop },
	popup: {
		left: space.xs,
		position: "fixed",
		top: `calc(${size.controlXl} + ${space.md})`,
		zIndex: layer.popup,
		":focus": { outlineStyle: "none" },
	},
	surface: {
		backgroundColor: color.surfaceRaised,
		borderColor: color.line,
		borderStyle: "solid",
		borderWidth: 1,
		boxShadow: shadow.menu,
		color: color.ink,
		overflow: "hidden",
		width: size.searchDialogWidth,
	},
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
	empty: {
		color: color.inkFaint,
		fontSize: font.sizeBase,
		margin: 0,
		paddingBlock: space.xl,
		textAlign: "center",
	},
	list: {
		display: "flex",
		flexDirection: "column",
		gap: space.xs,
		paddingBlockEnd: space.md,
		paddingInline: space.xs,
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
	itemText: { display: "flex", flexDirection: "column", gap: space.xxxs, lineHeight: font.lineLg },
	description: { color: color.inkSoft },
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

// The panel grows out of the sidebar's search button, and both boxes are only known
// at runtime, which CSS transitions can't measure.
const transition = { duration: 0.25, ease: [0.2, 0, 0, 1] } as const;

type SearchPopoverProps = {
	trigger: ReactElement;
	open: boolean;
	onOpenChange: (open: boolean) => void;
};

export function SearchPopover({ trigger, open, onOpenChange }: SearchPopoverProps) {
	const inputRef = useRef<HTMLInputElement>(null);

	return (
		<MotionConfig transition={transition} reducedMotion="user">
			<DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
				<DialogPrimitive.Trigger render={trigger} />
				<DialogPrimitive.Portal keepMounted>
					<AnimatePresence>
						{open && (
							<DialogPrimitive.Backdrop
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
					</AnimatePresence>
					<AnimatePresence>
						{open && (
							<DialogPrimitive.Popup
								{...stylex.props(styles.popup)}
								initialFocus={inputRef}
								aria-label="Search"
								render={<motion.div exit={{ opacity: 0 }} />}
							>
								<motion.div
									{...stylex.props(styles.surface)}
									layoutId="search-surface"
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									style={{ borderRadius: 20 }}
								>
									<SearchPanel inputRef={inputRef} morph onClose={() => onOpenChange(false)} />
								</motion.div>
							</DialogPrimitive.Popup>
						)}
					</AnimatePresence>
				</DialogPrimitive.Portal>
			</DialogPrimitive.Root>
		</MotionConfig>
	);
}

export function SearchDrawer({ trigger }: { trigger: ReactElement }) {
	const [open, setOpen] = useState(false);
	const inputRef = useRef<HTMLInputElement>(null);
	const isMobile = useMediaQuery("(max-width: 720px)");

	// The drawer is portaled, so hiding the top bar at desktop widths does not close it.
	if (open && !isMobile) setOpen(false);

	return (
		<Drawer open={open} onOpenChange={setOpen}>
			<DrawerTrigger render={trigger} />
			<DrawerPopup initialFocus={inputRef} aria-label="Search" sx={styles.drawer}>
				<SearchPanel inputRef={inputRef} onClose={() => setOpen(false)} />
			</DrawerPopup>
		</Drawer>
	);
}

type SearchPanelProps = {
	inputRef: RefObject<HTMLInputElement | null>;
	morph?: boolean;
	onClose: () => void;
};

function SearchPanel({ inputRef, morph, onClose }: SearchPanelProps) {
	const navigate = useNavigate();
	const [query, setQuery] = useState("");

	return (
		<Autocomplete
			open
			inline
			items={groups}
			itemToStringValue={(item) => item.label}
			autoHighlight="always"
			keepHighlight
			onValueChange={setQuery}
		>
			<div {...stylex.props(styles.inputRow, !morph && sheet.drawerHeader)}>
				<motion.span
					{...stylex.props(styles.searchIcon)}
					layoutId={morph ? "search-icon" : undefined}
					layout="position"
					aria-hidden="true"
				>
					<Search size={16} />
				</motion.span>
				<div {...stylex.props(styles.inputField)}>
					<AutocompleteInput ref={inputRef} sx={styles.input} aria-label="Search" />
					{query === "" && (
						<motion.span
							{...stylex.props(styles.placeholder)}
							layoutId={morph ? "search-label" : undefined}
							layout="position"
							aria-hidden="true"
						>
							Search....
						</motion.span>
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
				<p {...stylex.props(styles.empty, morph && styles.reveal)}>No matches found</p>
			</AutocompleteEmpty>

			<AutocompleteList sx={[styles.list, morph && styles.reveal]}>
				{(group: Group) => (
					<AutocompleteGroup key={group.label} items={group.items}>
						<AutocompleteGroupLabel sx={styles.groupLabel}>{group.label}</AutocompleteGroupLabel>
						<AutocompleteCollection>
							{(item: Item) => (
								<AutocompleteItem
									key={item.label}
									value={item}
									sx={styles.item}
									onClick={() => {
										onClose();
										navigate(item.link);
									}}
								>
									<group.icon size={16} />
									<span {...stylex.props(styles.itemText)}>
										{item.label}
										<span {...stylex.props(styles.description)}>{item.description}</span>
									</span>
								</AutocompleteItem>
							)}
						</AutocompleteCollection>
					</AutocompleteGroup>
				)}
			</AutocompleteList>

			<div {...stylex.props(styles.footer, morph && styles.reveal)} aria-hidden="true">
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
