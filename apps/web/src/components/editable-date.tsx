import {
	Button,
	Drawer,
	DrawerClose,
	DrawerPopup,
	DrawerTitle,
	DrawerTrigger,
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { format, startOfMonth } from "date-fns";
import { X } from "lucide-react";
import { useState } from "react";
import { useMediaQuery } from "../hooks/use-media-query";
import { space } from "../tokens.stylex";
import { cell, sheet } from "../ui-styles";
import { firstMonth, lastMonth, RangeCalendar } from "./range-calendar";

const styles = stylex.create({
	calendar: {
		paddingBlock: space.xs,
		paddingInline: space.md,
		width: "auto",
	},
	drawerBody: { paddingInline: space.md },
});

type EditableDateProps = {
	label: string;
	value: Date;
	onChange: (date: Date) => void;
	sx?: stylex.StyleXStyles;
};

export function EditableDate({ label, value, onChange, sx }: EditableDateProps) {
	const isMobile = useMediaQuery("(max-width: 720px)");
	const [open, setOpen] = useState(false);
	const [month, setMonth] = useState(startOfMonth(value));

	const trigger = (
		<Button variant="ghost" sx={[cell.editable, sx]} type="button" aria-label={label}>
			{format(value, "MMM d")}
		</Button>
	);

	const calendar = (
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
	);

	if (isMobile) {
		return (
			<Drawer open={open} onOpenChange={setOpen}>
				<DrawerTrigger render={trigger} />
				<DrawerPopup>
					<div {...stylex.props(sheet.header, sheet.drawerHeader)}>
						<DrawerTitle sx={sheet.title}>Date</DrawerTitle>
						<DrawerClose
							render={<Button variant="ghost" size="iconSm" sx={[sheet.iconButton, sheet.iconEnd]} />}
							aria-label="Close"
						>
							<X size={14} />
						</DrawerClose>
					</div>
					<div {...stylex.props(styles.drawerBody)}>{calendar}</div>
				</DrawerPopup>
			</Drawer>
		);
	}

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger render={trigger} />
			<PopoverContent align="start" aria-label="Choose a date" sx={styles.calendar}>
				{calendar}
			</PopoverContent>
		</Popover>
	);
}
