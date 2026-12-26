import * as stylex from "@stylexjs/stylex";
import { ListFilter } from "lucide-react";
import type { ReactElement } from "react";
import { categories } from "../categories";
import { radius } from "../tokens.stylex";
import { MenuDrawer, MenuDrawerItem } from "./menu-drawer";

const styles = stylex.create({
	dot: { borderRadius: radius.full, height: 8, width: 8 },
});

type CategoryDrawerProps = {
	title: string;
	trigger: ReactElement;
	value: string;
	onChange: (category: string) => void;
	showAll?: boolean;
};

export function CategoryDrawer({ title, trigger, value, onChange, showAll }: CategoryDrawerProps) {
	return (
		<MenuDrawer title={title} trigger={trigger}>
			{showAll && (
				<MenuDrawerItem
					icon={<ListFilter size={16} />}
					selected={value === ""}
					onClick={() => onChange("")}
				>
					All categories
				</MenuDrawerItem>
			)}
			{categories.map((option) => {
				const category = option.label.toLowerCase();

				return (
					<MenuDrawerItem
						key={category}
						icon={<span {...stylex.props(styles.dot, option.dot)} />}
						selected={value === category}
						onClick={() => onChange(category)}
					>
						{option.label}
					</MenuDrawerItem>
				);
			})}
		</MenuDrawer>
	);
}
