import * as stylex from "@stylexjs/stylex";
import { categories } from "../categories";
import { radius } from "../tokens.stylex";
import { OptionFilter } from "./option-filter";

const styles = stylex.create({
	dot: { borderRadius: radius.full, height: 8, width: 8 },
});

type CategoryFilterProps = {
	selected: string[];
	onChange: (selected: string[]) => void;
};

export function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
	return (
		<OptionFilter
			label="Category"
			options={categories.map((category) => ({
				label: category.label,
				icon: <span {...stylex.props(styles.dot, category.dot)} />,
			}))}
			selected={selected}
			onChange={onChange}
		/>
	);
}
