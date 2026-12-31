import * as stylex from "@stylexjs/stylex";
import { format, isSameDay, startOfMonth } from "date-fns";
import { useState } from "react";
import { space } from "../tokens.stylex";
import { FilterPill } from "./filter-pill";
import { firstMonth, lastMonth, RangeCalendar } from "./range-calendar";

const styles = stylex.create({
	calendar: { paddingInline: space.xxs },
});

type DateFilterProps = {
	from: Date | null;
	to: Date | null;
	defaultMonth: Date;
	onChange: (from: Date, to: Date) => void;
	onClear: () => void;
};

export function DateFilter({ from, to, defaultMonth, onChange, onClear }: DateFilterProps) {
	const [firstDay, setFirstDay] = useState<Date | null>(null);
	const [hovered, setHovered] = useState<Date | null>(null);
	const [month, setMonth] = useState(startOfMonth(from ?? defaultMonth));

	let value = "";
	if (from && to) {
		value = isSameDay(from, to) ? format(from, "MMM d") : `${format(from, "MMM d")} to ${format(to, "MMM d")}`;
	}

	return (
		<FilterPill
			label="Date"
			value={value}
			onClear={() => {
				setFirstDay(null);
				onClear();
			}}
		>
			<div {...stylex.props(styles.calendar)}>
				<RangeCalendar
					month={month}
					onMonthChange={setMonth}
					minMonth={firstMonth}
					maxMonth={lastMonth}
					from={firstDay ?? from}
					to={firstDay ? null : to}
					onSelect={(start, end) => {
						if (end) {
							setFirstDay(null);
							onChange(start, end);
						} else {
							setFirstDay(start);
						}
					}}
					hovered={hovered}
					onHover={setHovered}
				/>
			</div>
		</FilterPill>
	);
}
