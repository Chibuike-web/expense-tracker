import {
	Button,
	Drawer,
	DrawerClose,
	DrawerPopup,
	DrawerTitle,
	DrawerTrigger,
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { Check, ListFilter, X } from "lucide-react";
import { useState } from "react";
import { categories } from "../categories";
import { useMediaQuery } from "../hooks/use-media-query";
import { color, radius, size, space } from "../tokens.stylex";
import { sheet } from "../ui-styles";

const styles = stylex.create({
	list: {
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
	icon: {
		alignItems: "center",
		display: "inline-flex",
		flex: `0 0 ${size.iconSm}`,
		height: size.iconSm,
		justifyContent: "center",
	},
	dot: { borderRadius: radius.full, flex: "0 0 8px", height: 8, width: 8 },
	check: { color: color.inkSoft, marginLeft: "auto" },
});

type CategoryFilterProps = {
	value: string;
	onChange: (category: string) => void;
};

export function CategoryFilter({ value, onChange }: CategoryFilterProps) {
	const isMobile = useMediaQuery("(max-width: 720px)");
	const [drawerOpen, setDrawerOpen] = useState(false);

	if (drawerOpen && !isMobile) setDrawerOpen(false);

	function choose(category: string) {
		onChange(category);
		setDrawerOpen(false);
	}

	if (isMobile) {
		return (
			<Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
				<DrawerTrigger render={<Button variant="secondary" size="sm" />}>
					<ListFilter size={16} /> Filter
				</DrawerTrigger>
				<DrawerPopup>
					<div {...stylex.props(sheet.header, sheet.drawerHeader)}>
						<DrawerTitle sx={sheet.title}>Filter by category</DrawerTitle>
						<DrawerClose
							render={<Button variant="ghost" size="iconSm" sx={[sheet.iconButton, sheet.iconEnd]} />}
							aria-label="Close"
						>
							<X size={14} />
						</DrawerClose>
					</div>
					<div {...stylex.props(styles.list)}>
						<Button
							variant="ghost"
							size="sm"
							sx={styles.row}
							aria-pressed={value === ""}
							onClick={() => choose("")}
						>
							<span {...stylex.props(styles.icon)}>
								<ListFilter size={16} />
							</span>
							All categories
							{value === "" && <Check {...stylex.props(styles.check)} size={16} />}
						</Button>
						{categories.map((option) => {
							const category = option.label.toLowerCase();

							return (
								<Button
									key={category}
									variant="ghost"
									size="sm"
									sx={styles.row}
									aria-pressed={value === category}
									onClick={() => choose(category)}
								>
									<span {...stylex.props(styles.icon)}>
										<span {...stylex.props(styles.dot, option.dot)} />
									</span>
									{option.label}
									{value === category && <Check {...stylex.props(styles.check)} size={16} />}
								</Button>
							);
						})}
					</div>
				</DrawerPopup>
			</Drawer>
		);
	}

	return (
		<DropdownMenu>
			<DropdownMenuTrigger render={<Button variant="secondary" size="sm" type="button" />}>
				<ListFilter size={16} /> Filter
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end" sideOffset={4}>
				<DropdownMenuItem onClick={() => onChange("")}>All categories</DropdownMenuItem>
				<DropdownMenuSeparator />
				{categories.map((option) => (
					<DropdownMenuItem key={option.label} onClick={() => onChange(option.label.toLowerCase())}>
						<span {...stylex.props(styles.dot, option.dot)} />
						{option.label}
					</DropdownMenuItem>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
