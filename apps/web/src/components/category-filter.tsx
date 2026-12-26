import {
	Button,
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { ListFilter } from "lucide-react";
import { categories } from "../categories";
import { useMediaQuery } from "../hooks/use-media-query";
import { radius } from "../tokens.stylex";
import { CategoryDrawer } from "./category-drawer";

const styles = stylex.create({
	dot: { borderRadius: radius.full, flex: "0 0 8px", height: 8, width: 8 },
});

type CategoryFilterProps = {
	value: string;
	onChange: (category: string) => void;
};

export function CategoryFilter({ value, onChange }: CategoryFilterProps) {
	const isMobile = useMediaQuery("(max-width: 720px)");

	if (isMobile) {
		return (
			<CategoryDrawer
				title="Filter by category"
				trigger={
					<Button variant="secondary" size="sm">
						<ListFilter size={16} /> Filter
					</Button>
				}
				value={value}
				onChange={onChange}
				showAll
			/>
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
