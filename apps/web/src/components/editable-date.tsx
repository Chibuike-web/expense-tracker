import { Button, Popover, PopoverContent, PopoverTrigger } from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { format, startOfMonth } from "date-fns";
import { useState } from "react";
import { space } from "../tokens.stylex";
import { cell } from "../ui-styles";
import { firstMonth, lastMonth, RangeCalendar } from "./range-calendar";

const styles = stylex.create({
	calendar: {
		paddingBlock: space.xs,
		paddingInline: space.md,
		width: { default: "auto", "@media (max-width: 720px)": `calc(100vw - ${space.xxl})` },
	},
});

type EditableDateProps = {
	label: string;
	value: Date;
	onChange: (date: Date) => void;
	sx?: stylex.StyleXStyles;
};

export function EditableDate({ label, value, onChange, sx }: EditableDateProps) {
	const [open, setOpen] = useState(false);
	const [month, setMonth] = useState(startOfMonth(value));

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger
				render={<Button variant="ghost" sx={[cell.editable, sx]} type="button" />}
				aria-label={label}
			>
				{format(value, "MMM d")}
			</PopoverTrigger>
			<PopoverContent align="start" aria-label="Choose a date" sx={styles.calendar}>
				<RangeCalendar
					month={month}
					onMonthChange={setMonth}
					minMonth={firstMonth}
					maxMonth={lastMonth}
					from={value}
					to={value}
					onSelect={(day) => {
						onChange(day);
						setMonth(startOfMonth(day));
						setOpen(false);
					}}
					hovered={null}
					onHover={() => {}}
				/>
			</PopoverContent>
		</Popover>
	);
}
