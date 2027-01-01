import { Button } from "@expensetracker/ui";
import type { StyleXStyles } from "@stylexjs/stylex";
import { format } from "date-fns";
import { cell } from "../ui-styles";
import { DatePicker } from "./date-picker";

type EditableDateProps = {
	label: string;
	value: Date;
	onChange: (date: Date) => void;
	sx?: StyleXStyles;
};

export function EditableDate({ label, value, onChange, sx }: EditableDateProps) {
	return (
		<DatePicker
			trigger={
				<Button variant="ghost" sx={[cell.editable, sx]} type="button" aria-label={label}>
					{format(value, "MMM d")}
				</Button>
			}
			value={value}
			onChange={onChange}
		/>
	);
}
