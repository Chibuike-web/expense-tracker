import * as stylex from "@stylexjs/stylex";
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
};

export function CategoryDrawer({ title, trigger, value, onChange }: CategoryDrawerProps) {
	return (
		<MenuDrawer title={title} trigger={trigger}>
			{categories.map((category) => (
				<MenuDrawerItem
					key={category.label}
					icon={<span {...stylex.props(styles.dot, category.dot)} />}
					selected={value === category.label}
					onClick={() => onChange(category.label)}
				>
					{category.label}
				</MenuDrawerItem>
			))}
		</MenuDrawer>
	);
}
