import {
	Button,
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { Tag, X } from "lucide-react";
import { categories } from "../categories";
import { useMediaQuery } from "../hooks/use-media-query";
import { color, font, layer, radius, shadow, size, space } from "../tokens.stylex";
import { CategoryDrawer } from "./category-drawer";
import type { RowAction } from "./row-actions";

const rise = stylex.keyframes({ from: { opacity: 0, transform: "translateY(16px)" } });

const styles = stylex.create({
	bar: {
		alignItems: "center",
		alignSelf: "center",
		animationDuration: "200ms",
		animationName: rise,
		animationTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
		backgroundColor: color.surfaceRaised,
		borderColor: color.line,
		borderRadius: radius.full,
		borderStyle: "solid",
		borderWidth: 1,
		bottom: {
			default: space.xl,
			"@media (max-width: 720px)": "calc(84px + env(safe-area-inset-bottom))",
		},
		boxShadow: shadow.raised,
		display: "flex",
		fontVariantNumeric: "tabular-nums",
		marginBlockEnd: space.xl,
		marginBlockStart: "auto",
		padding: space.xxs,
		paddingInlineStart: space.md,
		position: "sticky",
		whiteSpace: "nowrap",
		zIndex: layer.bar,
	},
	count: { color: color.ink, fontWeight: font.weightSemibold },
	total: { color: color.inkSoft, marginInline: space.xs },
	action: { paddingInline: { default: space.sm, "@media (max-width: 720px)": space.xs } },
	label: { display: { default: "inline", "@media (max-width: 720px)": "none" } },
	destructive: {
		backgroundColor: {
			default: "transparent",
			":hover": { default: null, "@media (hover: hover)": color.negativeSoft },
			":active": color.negativeSoft,
		},
		color: color.negative,
	},
	dot: { borderRadius: radius.full, flex: "0 0 8px", height: 8, width: 8 },
	menu: { width: size.categoryMenuWidth },
});

const naira = new Intl.NumberFormat("en-NG", {
	style: "currency",
	currency: "NGN",
	maximumFractionDigits: 0,
});

type BulkBarProps = {
	items: { amount: number }[];
	actions: RowAction[];
	onCategoryChange: (category: string) => void;
	onClear: () => void;
};

export function BulkBar({ items, actions, onCategoryChange, onClear }: BulkBarProps) {
	const isMobile = useMediaQuery("(max-width: 720px)");
	const total = items.reduce((sum, item) => sum + item.amount, 0);

	const categoryButton = (
		<Button variant="ghost" size="sm" sx={styles.action} type="button" aria-label="Change category">
			<Tag size={16} />
			<span {...stylex.props(styles.label)}>Change category</span>
		</Button>
	);

	return (
		<div {...stylex.props(styles.bar)} role="group" aria-label="Bulk actions">
			<strong {...stylex.props(styles.count)} aria-live="polite">
				{items.length} selected
			</strong>
			<span {...stylex.props(styles.total)}>{naira.format(total)}</span>

			{isMobile ? (
				<CategoryDrawer title="Change category" trigger={categoryButton} value="" onChange={onCategoryChange} />
			) : (
				<DropdownMenu>
					<DropdownMenuTrigger render={categoryButton} />
					<DropdownMenuContent align="center" side="top" sideOffset={8} sx={styles.menu}>
						{categories.map((option) => (
							<DropdownMenuItem key={option.label} onClick={() => onCategoryChange(option.label)}>
								<span {...stylex.props(styles.dot, option.dot)} />
								{option.label}
							</DropdownMenuItem>
						))}
					</DropdownMenuContent>
				</DropdownMenu>
			)}

			{actions.map((action) => (
				<Button
					key={action.label}
					variant="ghost"
					size="sm"
					sx={[styles.action, action.destructive && styles.destructive]}
					type="button"
					aria-label={action.label}
					onClick={action.onClick}
				>
					{action.icon}
					<span {...stylex.props(styles.label)}>{action.label}</span>
				</Button>
			))}
			<Button variant="ghost" size="icon" type="button" aria-label="Clear selection" onClick={onClear}>
				<X size={16} />
			</Button>
		</div>
	);
}
