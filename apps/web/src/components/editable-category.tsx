import { Button, Select, SelectContent, SelectItem, SelectTrigger } from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { categories } from "../categories";
import { useMediaQuery } from "../hooks/use-media-query";
import { radius, size } from "../tokens.stylex";
import { cell } from "../ui-styles";
import { CategoryDrawer } from "./category-drawer";

const styles = stylex.create({
	dot: { borderRadius: radius.full, flex: "0 0 8px", height: 8, width: 8 },
	menu: { width: size.categoryMenuWidth },
});

type EditableCategoryProps = {
	label: string;
	value: string;
	onChange: (category: string) => void;
	sx?: stylex.StyleXStyles;
};

export function EditableCategory({ label, value, onChange, sx }: EditableCategoryProps) {
	const isMobile = useMediaQuery("(max-width: 720px)");

	if (isMobile) {
		return (
			<CategoryDrawer
				title="Category"
				trigger={
					<Button variant="ghost" sx={[cell.editable, sx]} type="button" aria-label={label}>
						{value}
					</Button>
				}
				value={value}
				onChange={onChange}
			/>
		);
	}

	return (
		<Select modal={false} value={value} onValueChange={(category) => category && onChange(category)}>
			<SelectTrigger chevron={false} aria-label={label} sx={[cell.editable, sx]}>
				{value}
			</SelectTrigger>
			<SelectContent sx={styles.menu}>
				{categories.map((option) => (
					<SelectItem
						icon={<span {...stylex.props(styles.dot, option.dot)} />}
						key={option.label}
						value={option.label}
					>
						{option.label}
					</SelectItem>
				))}
			</SelectContent>
		</Select>
	);
}
