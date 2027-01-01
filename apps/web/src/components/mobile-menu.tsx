import {
	Button,
	Drawer,
	DrawerClose,
	DrawerPopup,
	DrawerTitle,
	DrawerTrigger,
} from "@expensetracker/ui";
import { Link } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { Bell, ChevronLeft, ChevronRight, CircleHelp, ListFilter, LogOut, Plus, Settings, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";
import { type ReactElement, type RefObject, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { categories } from "../categories";
import { useMeasure } from "../hooks/use-measure";
import { useMediaQuery } from "../hooks/use-media-query";
import { color, font, radius, size, space } from "../tokens.stylex";
import { sheet } from "../ui-styles";
import { NewCategoryForm } from "./new-category-form";

const blurIn = stylex.keyframes({ from: { opacity: 0, filter: "blur(4px)" } });
const fadeIn = stylex.keyframes({ from: { opacity: 0 } });

const styles = stylex.create({
	body: {
		display: "flex",
		flexDirection: "column",
		gap: 2,
		paddingBlockEnd: space.sm,
		paddingBlockStart: space.xxs,
		paddingInline: space.sm,
	},
	row: {
		gap: space.xs,
		justifyContent: "flex-start",
		paddingInline: space.insetMd,
		width: "100%",
	},
	rowDanger: {
		backgroundColor: {
			default: "transparent",
			":hover": { default: null, "@media (hover: hover)": color.negativeSoft },
			":active": color.negativeSoft,
		},
		color: color.negative,
	},
	icon: {
		alignItems: "center",
		display: "inline-flex",
		flex: `0 0 ${size.iconSm}`,
		height: size.iconSm,
		justifyContent: "center",
	},
	dot: { borderRadius: radius.full, height: 8, width: 8 },
	trailing: {
		alignItems: "center",
		color: color.sidebarMuted,
		display: "inline-flex",
		fontSize: font.sizeSm,
		fontVariantNumeric: "tabular-nums",
		marginLeft: "auto",
	},
	divider: {
		backgroundColor: color.line,
		height: 1,
		marginBlock: space.xs,
		marginInline: space.insetMd,
	},
	identity: {
		alignItems: "center",
		display: "flex",
		gap: space.xs,
		marginBlockStart: space.md,
		paddingBlock: space.xs,
		paddingInline: space.insetSm,
	},
	avatar: {
		alignItems: "center",
		backgroundColor: color.accentSoft,
		borderRadius: radius.full,
		color: color.sidebarLogo,
		display: "inline-flex",
		flex: `0 0 ${size.controlXs}`,
		fontSize: font.sizeXs,
		fontWeight: font.weightSemibold,
		height: size.controlXs,
		justifyContent: "center",
	},
	identityText: { display: "flex", flexDirection: "column", gap: space.xxxs, minWidth: 0 },
	name: {
		color: color.ink,
		fontSize: font.sizeBase,
		fontWeight: font.weightMedium,
		lineHeight: font.lineMd,
	},
	email: {
		color: color.inkSoft,
		fontSize: font.sizeSm,
		lineHeight: font.lineSm,
		overflow: "hidden",
		textOverflow: "ellipsis",
		whiteSpace: "nowrap",
	},
	addButton: {
		backgroundColor: {
			default: color.surfaceMuted,
			":hover": { default: null, "@media (hover: hover)": color.iconChipHover },
			":active": color.iconChipHover,
		},
		gap: space.xs,
		marginBlockStart: space.xs,
		width: "100%",
	},
	enter: {
		animationName: {
			default: blurIn,
			"@media (prefers-reduced-motion: reduce)": fadeIn,
		},
		animationDuration: "250ms",
		animationTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
	},
});

type View = "menu" | "categories" | "new-category";

const unreadCount = 3;

type MobileMenuProps = {
	trigger: ReactElement;
};

const variants: Variants = {
	hidden: (direction: number) => ({ x: `${110 * direction}%`, opacity: 0 }),
	visible: { x: 0, opacity: 1 },
	exit: (direction: number) => ({ x: `${-110 * direction}%`, opacity: 0 }),
};
const reducedVariants: Variants = {
	hidden: { opacity: 0 },
	visible: { opacity: 1 },
	exit: { opacity: 1 },
};

export function MobileMenu({ trigger }: MobileMenuProps) {
	const [open, setOpen] = useState(false);
	const [view, setView] = useState<View>("menu");
	const backRef = useRef<HTMLButtonElement>(null);
	const categoriesRef = useRef<HTMLButtonElement>(null);
	const addCategoryRef = useRef<HTMLButtonElement>(null);
	const nameRef = useRef<HTMLInputElement>(null);
	const isMobile = useMediaQuery("(max-width: 720px)");
	const [contentRef, content] = useMeasure<HTMLDivElement>();
	const [direction, setDirection] = useState<number | null>(null);
	const reduceMotion = useReducedMotion();

	// The drawer is portaled, so hiding the top bar at desktop widths does not close it.
	if (open && !isMobile) setOpen(false);

	// Switching views unmounts the focused button, so move focus into the view that replaced it.
	function goTo(next: View, focusTarget: RefObject<HTMLElement | null>) {
		flushSync(() => setView(next));
		focusTarget.current?.focus();
	}

	let title = "Menu";
	let onBack: (() => void) | undefined;
	switch (view) {
		case "categories":
			title = "Categories";
			onBack = () => {
				setDirection(-1);
				goTo("menu", categoriesRef);
			};
			break;
		case "new-category":
			title = "New category";
			onBack = () => {
				setDirection(-1);
				goTo("categories", addCategoryRef);
			};
			break;
	}

	return (
		<Drawer
			open={open}
			onOpenChange={setOpen}
			onOpenChangeComplete={(isOpen) => {
				if (!isOpen) setView("menu");
			}}
		>
			<DrawerTrigger render={trigger} />
			<DrawerPopup>
				<Header title={title} backRef={backRef} onBack={onBack} />
				{/* Each view's height is only known once it renders, so CSS can't transition between them. */}
				<motion.div
					animate={{ height: content.height || "auto" }}
					transition={reduceMotion ? { duration: 0 } : { duration: 0.25, ease: [0.2, 0, 0, 1] }}
					style={{ overflow: "clip", position: "relative" }}
				>
					<div ref={contentRef}>
						<AnimatePresence mode="popLayout" initial={false} custom={direction}>
							<motion.div
								key={view}
								custom={direction}
								variants={reduceMotion ? reducedVariants : variants}
								initial="hidden"
								animate="visible"
								exit="exit"
								transition={{ duration: 0.5, type: "spring", bounce: 0 }}
							>
								<MenuView
									setDirection={setDirection}
									view={view}
									goTo={goTo}
									onClose={() => setOpen(false)}
									backRef={backRef}
									categoriesRef={categoriesRef}
									addCategoryRef={addCategoryRef}
									nameRef={nameRef}
								/>
							</motion.div>
						</AnimatePresence>
					</div>
				</motion.div>
			</DrawerPopup>
		</Drawer>
	);
}

type MenuViewProps = {
	view: View;
	goTo: (next: View, focusTarget: RefObject<HTMLElement | null>) => void;
	onClose: () => void;
	backRef: RefObject<HTMLButtonElement | null>;
	categoriesRef: RefObject<HTMLButtonElement | null>;
	addCategoryRef: RefObject<HTMLButtonElement | null>;
	nameRef: RefObject<HTMLInputElement | null>;
	setDirection: (value: number | null) => void;
};

function MenuView({
	view,
	goTo,
	onClose,
	backRef,
	categoriesRef,
	addCategoryRef,
	nameRef,
	setDirection,
}: MenuViewProps) {
	switch (view) {
		case "menu":
			return (
				<div {...stylex.props(styles.body)}>
					<Button
						variant="ghost"
						size="sm"
						sx={styles.row}
						nativeButton={false}
						render={<Link to="/inbox" />}
						onClick={onClose}
					>
						<span {...stylex.props(styles.icon)}>
							<Bell size={16} />
						</span>
						Inbox
						<span {...stylex.props(styles.trailing)}>{unreadCount}</span>
					</Button>
					<Button
						variant="ghost"
						size="sm"
						sx={styles.row}
						ref={categoriesRef}
						onClick={() => {
							setDirection(1);
							goTo("categories", backRef);
						}}
					>
						<span {...stylex.props(styles.icon)}>
							<ListFilter size={16} />
						</span>
						Categories
						<span {...stylex.props(styles.trailing)}>
							<ChevronRight size={16} />
						</span>
					</Button>

					<div {...stylex.props(styles.divider)} role="separator" />

					<Button
						variant="ghost"
						size="sm"
						sx={styles.row}
						nativeButton={false}
						render={<Link to="/settings" />}
						onClick={onClose}
					>
						<span {...stylex.props(styles.icon)}>
							<Settings size={16} />
						</span>
						Settings
					</Button>
					<Button variant="ghost" size="sm" sx={styles.row}>
						<span {...stylex.props(styles.icon)}>
							<CircleHelp size={16} />
						</span>
						Help
					</Button>
					<Button
						variant="ghost"
						size="sm"
						sx={[styles.row, styles.rowDanger]}
						nativeButton={false}
						render={<Link to="/sign-in" />}
					>
						<span {...stylex.props(styles.icon)}>
							<LogOut size={16} />
						</span>
						Sign out
					</Button>

					<div {...stylex.props(styles.identity)}>
						<span {...stylex.props(styles.avatar)}>CM</span>
						<span {...stylex.props(styles.identityText)}>
							<span {...stylex.props(styles.name)}>Chibuike Maduabuchi</span>
							<span {...stylex.props(styles.email)}>chibuikemaduabuchi2023@gmail.com</span>
						</span>
					</div>
				</div>
			);
		case "categories":
			return (
				<div {...stylex.props(styles.body)}>
					{categories.map((category) => (
						<Button key={category.label} variant="ghost" size="sm" sx={styles.row}>
							<span {...stylex.props(styles.icon)}>
								<span {...stylex.props(styles.dot, category.dot)} />
							</span>
							{category.label}
							<span {...stylex.props(styles.trailing)}>{category.count}</span>
						</Button>
					))}
					<Button
						variant="ghost"
						size="sm"
						sx={styles.addButton}
						ref={addCategoryRef}
						onClick={() => {
							setDirection(1);
							goTo("new-category", nameRef);
						}}
					>
						<Plus size={16} />
						Add new category
					</Button>
				</div>
			);
		case "new-category":
			return (
				<NewCategoryForm
					nameRef={nameRef}
					onCancel={() => {
						setDirection(-1);
						goTo("categories", addCategoryRef);
					}}
				/>
			);
	}
}

type HeaderProps = {
	title: string;
	backRef?: RefObject<HTMLButtonElement | null>;
	onBack?: () => void;
};

function Header({ title, backRef, onBack }: HeaderProps) {
	return (
		<div {...stylex.props(sheet.header, sheet.drawerHeader)}>
			{onBack ? (
				<Button
					variant="ghost"
					size="iconSm"
					sx={[sheet.iconButton, sheet.iconStart, styles.enter]}
					ref={backRef}
					aria-label="Back"
					onClick={onBack}
				>
					<ChevronLeft size={14} />
				</Button>
			) : null}
			<DrawerTitle key={title} sx={[sheet.title, styles.enter]}>
				{title}
			</DrawerTitle>
			<DrawerClose
				render={<Button variant="ghost" size="iconSm" sx={[sheet.iconButton, sheet.iconEnd]} />}
				aria-label="Close"
			>
				<X size={14} />
			</DrawerClose>
		</div>
	);
}
