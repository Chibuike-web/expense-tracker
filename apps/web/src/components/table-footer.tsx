import { Button, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useMediaQuery } from "../hooks/use-media-query";
import { color, size, space } from "../tokens.stylex";
import { MenuDrawer, MenuDrawerItem } from "./menu-drawer";

const styles = stylex.create({
	footer: {
		alignItems: "center",
		color: color.inkSoft,
		display: "flex",
		fontVariantNumeric: "tabular-nums",
		height: 56,
		justifyContent: "space-between",
		paddingInline: { default: space.md, "@media (max-width: 720px)": space.sm },
	},
	limit: {
		backgroundColor: { default: "transparent", ":hover": color.surfaceMuted },
		borderWidth: 0,
		color: color.inkSoft,
		height: size.controlMd,
		marginInlineStart: `calc(${space.sm} * -1)`,
		paddingInline: space.sm,
	},
	limitMenu: { width: 96 },
	pages: {
		alignItems: "center",
		display: "flex",
		gap: space.xxs,
		marginInlineEnd: `calc(${space.xxs} * -1)`,
	},
	range: { marginInlineEnd: space.xxs },
});

export const rowLimits = [10, 25, 50];

type TableFooterProps = {
	rowCount: number;
	page: number;
	limit: number;
	onPageChange: (page: number) => void;
	onLimitChange: (limit: number) => void;
};

export function TableFooter({ rowCount, page, limit, onPageChange, onLimitChange }: TableFooterProps) {
	const isMobile = useMediaQuery("(max-width: 720px)");
	const firstRow = (page - 1) * limit + 1;
	const lastRow = Math.min(page * limit, rowCount);

	return (
		<div {...stylex.props(styles.footer)}>
			{isMobile ? (
				<MenuDrawer
					title="Rows per page"
					trigger={
						<Button variant="ghost" size="sm" type="button" aria-label="Rows per page" sx={styles.limit}>
							{limit}
							<ChevronDown size={16} />
						</Button>
					}
				>
					{rowLimits.map((option) => (
						<MenuDrawerItem key={option} selected={option === limit} onClick={() => onLimitChange(option)}>
							{option}
						</MenuDrawerItem>
					))}
				</MenuDrawer>
			) : (
				<Select value={limit} onValueChange={(value) => value && onLimitChange(value)}>
					<SelectTrigger aria-label="Rows per page" sx={styles.limit}>
						<SelectValue />
					</SelectTrigger>
					<SelectContent sx={styles.limitMenu}>
						{rowLimits.map((option) => (
							<SelectItem key={option} value={option}>
								{option}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			)}
			<nav {...stylex.props(styles.pages)} aria-label="Pages">
				<span {...stylex.props(styles.range)} aria-live="polite">
					{firstRow}–{lastRow} of {rowCount}
				</span>
				<Button
					variant="ghost"
					size="iconSm"
					type="button"
					aria-label="Previous page"
					disabled={page === 1}
					onClick={() => onPageChange(page - 1)}
				>
					<ChevronLeft size={16} />
				</Button>
				<Button
					variant="ghost"
					size="iconSm"
					type="button"
					aria-label="Next page"
					disabled={lastRow === rowCount}
					onClick={() => onPageChange(page + 1)}
				>
					<ChevronRight size={16} />
				</Button>
			</nav>
		</div>
	);
}
