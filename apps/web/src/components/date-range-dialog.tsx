import {
	Button,
	Dialog,
	DialogClose,
	DialogContent,
	DialogHeader,
	DialogTitle,
	Drawer,
	DrawerClose,
	DrawerPopup,
	DrawerTitle,
	Input,
	Label,
} from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { addMonths, format, min, startOfMonth, subMonths } from "date-fns";
import { X } from "lucide-react";
import { useState } from "react";
import { useMediaQuery } from "../hooks/use-media-query";
import { type DateRange, dateInputFormat, parseDateInput } from "../utils/date-ranges";
import { Collapse } from "./collapse";
import { calendarYears, firstMonth, lastMonth, RangeCalendar } from "./range-calendar";
import { color, font, radius, size, space } from "../tokens.stylex";
import { sheet } from "../ui-styles";

const styles = stylex.create({
	content: { width: size.rangeDialogWidth },
	form: { display: "flex", flex: 1, flexDirection: "column", minHeight: 0 },
	body: { display: "flex", flex: 1, flexDirection: "column", minHeight: 0, overflowY: "auto" },
	footer: { display: "flex", gap: space.sm, justifyContent: "flex-end", padding: space.md },
	fields: {
		display: "grid",
		gap: space.sm,
		gridTemplateColumns: { default: "1fr 1fr", "@media (max-width: 560px)": "1fr" },
		padding: space.md,
	},
	calendars: {
		display: "grid",
		gap: space.sm,
		gridTemplateColumns: { default: "1fr 1fr", "@media (max-width: 720px)": "1fr" },
		justifyItems: { default: "center", "@media (max-width: 720px)": "stretch" },
		paddingInline: space.md,
	},
	group: { display: "flex", flexDirection: "column" },
	label: { marginBlockEnd: space.xs },
	input: {
		borderRadius: radius.full,
		minHeight: size.controlLg,
		paddingInline: space.md,
	},
	error: { color: color.negative, fontSize: font.sizeSm, paddingBlockStart: space.xs },
	close: {
		backgroundColor: { default: color.iconChip, ":hover": color.iconChipHover },
		borderRadius: radius.full,
		color: { default: color.inkSoft, ":hover": color.ink },
		height: size.controlXs,
		width: size.controlXs,
	},
});

type DateRangeDialogProps = {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	initialRange: DateRange;
	onApply: (range: DateRange) => void;
};

export function DateRangeDialog({
	open,
	onOpenChange,
	initialRange,
	onApply,
}: DateRangeDialogProps) {
	const isMobile = useMediaQuery("(max-width: 720px)");
	const form = <DateRangeForm initialRange={initialRange} onApply={onApply} />;

	if (isMobile) {
		return (
			<Drawer open={open} onOpenChange={onOpenChange}>
				<DrawerPopup>
					<div {...stylex.props(sheet.header, sheet.drawerHeader, sheet.headerDivider)}>
						<DrawerTitle sx={sheet.title}>Set date range</DrawerTitle>
						<DrawerClose
							render={
								<Button variant="ghost" size="iconSm" sx={[sheet.iconButton, sheet.iconEnd]} />
							}
							aria-label="Close"
						>
							<X size={14} />
						</DrawerClose>
					</div>
					{form}
				</DrawerPopup>
			</Drawer>
		);
	}

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent sx={styles.content}>
				<DialogHeader>
					<DialogTitle>Set date range</DialogTitle>
					<DialogClose
						render={<Button variant="ghost" size="icon" aria-label="Close" sx={styles.close} />}
					>
						<X size={14} />
					</DialogClose>
				</DialogHeader>
				{form}
			</DialogContent>
		</Dialog>
	);
}

const lastLeftMonth = subMonths(lastMonth, 1);

// Lives inside the dialog or drawer popup, which unmounts on close, so every open starts from initialRange.
function DateRangeForm({
	initialRange,
	onApply,
}: Pick<DateRangeDialogProps, "initialRange" | "onApply">) {
	const [startText, setStartText] = useState(format(initialRange.from, dateInputFormat));
	const [endText, setEndText] = useState(format(initialRange.to, dateInputFormat));
	const isMobile = useMediaQuery("(max-width: 720px)");
	const [month, setMonth] = useState(startOfMonth(initialRange.from));
	const [hovered, setHovered] = useState<Date | null>(null);
	const leftMonth = min([month, lastLeftMonth]);

	const from = parseDateInput(startText);
	const to = parseDateInput(endText);
	const startInvalid = startText !== "" && !from;
	const endInvalid = endText !== "" && !to;
	const endBeforeStart = from !== null && to !== null && to < from;

	function showMonthOf(text: string) {
		const date = parseDateInput(text);
		if (date && calendarYears.includes(date.getFullYear())) setMonth(startOfMonth(date));
	}

	function selectRange(start: Date, end: Date | null) {
		setStartText(format(start, dateInputFormat));
		setEndText(end ? format(end, dateInputFormat) : "");
	}

	return (
		<form
			{...stylex.props(styles.form)}
			onSubmit={(event) => {
				event.preventDefault();
				if (from && to && !endBeforeStart) onApply({ from, to });
			}}
		>
			<div {...stylex.props(styles.body)}>
				<div {...stylex.props(styles.fields)}>
					<DateField
						id="range-start"
						label="Start date"
						value={startText}
						onChange={(text) => {
							setStartText(text);
							showMonthOf(text);
						}}
						error={startInvalid ? "Use a date like 22nd December, 2026" : null}
					/>
					<DateField
						id="range-end"
						label="End date"
						value={endText}
						onChange={(text) => {
							setEndText(text);
							showMonthOf(text);
						}}
						error={
							endInvalid
								? "Use a date like 22nd December, 2026"
								: endBeforeStart
									? "End date must be on or after the start date"
									: null
						}
					/>
				</div>
				<div {...stylex.props(styles.calendars)}>
					{isMobile ? (
						<RangeCalendar
							month={month}
							onMonthChange={setMonth}
							minMonth={firstMonth}
							maxMonth={lastMonth}
							from={from}
							to={to}
							onSelect={selectRange}
							hovered={hovered}
							onHover={setHovered}
						/>
					) : (
						<>
							<RangeCalendar
								month={leftMonth}
								onMonthChange={setMonth}
								minMonth={firstMonth}
								maxMonth={lastLeftMonth}
								from={from}
								to={to}
								onSelect={selectRange}
								hovered={hovered}
								onHover={setHovered}
							/>
							<RangeCalendar
								month={addMonths(leftMonth, 1)}
								onMonthChange={(rightMonth) => setMonth(subMonths(rightMonth, 1))}
								minMonth={addMonths(firstMonth, 1)}
								maxMonth={lastMonth}
								from={from}
								to={to}
								onSelect={selectRange}
								hovered={hovered}
								onHover={setHovered}
							/>
						</>
					)}
				</div>
			</div>
			<div {...stylex.props(styles.footer)}>
				<Button
					variant="secondary"
					size="sm"
					type="button"
					onClick={() => {
						setStartText("");
						setEndText("");
					}}
				>
					Reset
				</Button>
				<Button size="sm" type="submit" disabled={!from || !to || endBeforeStart}>
					Apply date range
				</Button>
			</div>
		</form>
	);
}

type DateFieldProps = {
	id: string;
	label: string;
	value: string;
	onChange: (value: string) => void;
	error: string | null;
};

function DateField({ id, label, value, onChange, error }: DateFieldProps) {
	return (
		<div {...stylex.props(styles.group)}>
			<Label htmlFor={id} sx={styles.label}>
				{label}
			</Label>
			<Input
				sx={styles.input}
				id={id}
				value={value}
				onValueChange={onChange}
				placeholder="Eg. 22nd December, 2026"
				autoComplete="off"
				aria-invalid={error !== null}
				aria-describedby={error ? `${id}-error` : undefined}
			/>
			<Collapse>
				{error && (
					<p {...stylex.props(styles.error)} id={`${id}-error`}>
						{error}
					</p>
				)}
			</Collapse>
		</div>
	);
}
