import { Checkbox } from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";
import { color, radius, size, space } from "../tokens.stylex";
import { FilterPill } from "./filter-pill";

const styles = stylex.create({
	option: {
		alignItems: "center",
		backgroundColor: { default: "transparent", ":hover": color.surfaceMuted },
		borderRadius: radius.full,
		color: color.ink,
		cursor: "pointer",
		display: "flex",
		gap: space.xs,
		height: size.controlLg,
		minWidth: 184,
		paddingInline: space.sm,
	},
});

type OptionFilterProps = {
	label: string;
	options: { label: string; icon?: ReactNode }[];
	selected: string[];
	onChange: (selected: string[]) => void;
};

export function OptionFilter({ label, options, selected, onChange }: OptionFilterProps) {
	let value = selected[0] ?? "";
	if (selected.length > 1) value = `${selected[0]} +${selected.length - 1}`;

	function toggle(option: string) {
		if (selected.includes(option)) {
			onChange(selected.filter((item) => item !== option));
		} else {
			onChange([...selected, option]);
		}
	}

	return (
		<FilterPill label={label} value={value} onClear={() => onChange([])}>
			{options.map((option) => (
				<label {...stylex.props(styles.option)} key={option.label}>
					<Checkbox checked={selected.includes(option.label)} onCheckedChange={() => toggle(option.label)} />
					{option.icon}
					{option.label}
				</label>
			))}
		</FilterPill>
	);
}
