import {
	Button,
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@expensetracker/ui";
import { ChevronLeft, ChevronRight, ChevronsUpDown } from "lucide-react";
import * as stylex from "@stylexjs/stylex";
import {
	addMonths,
	clamp,
	eachDayOfInterval,
	endOfMonth,
	endOfWeek,
	format,
	isSameDay,
	isSameMonth,
	max,
	min,
	startOfWeek,
	subMonths,
} from "date-fns";
import { useMediaQuery } from "../hooks/use-media-query";
import { color, font, radius, size, space } from "../tokens.stylex";
import { MenuDrawer, MenuDrawerItem } from "./menu-drawer";

const styles = stylex.create({
	root: {
		alignSelf: "flex-start",
		display: "flex",
		flexDirection: "column",
		gap: space.lg,
		paddingBlock: space.sm,
	},
	header: { alignItems: "center", display: "flex", justifyContent: "space-between" },
	nav: { color: color.ink, height: size.controlLg, width: size.controlLg },
	pickers: { alignItems: "center", display: "flex" },
	picker: {
		backgroundColor: { default: "transparent", ":hover": color.surfaceMuted },
		borderWidth: 0,
		color: color.ink,
		fontWeight: font.weightRegular,
		gap: 2,
		height: size.controlLg,
		paddingInline: space.xs,
	},
	pickerFilled: {
		backgroundColor: { default: color.surfaceMuted, ":hover": color.iconChipHover },
	},
	monthMenu: { width: size.monthMenuWidth, paddingInlineEnd: 0 },
	yearMenu: { width: size.yearMenuWidth },
	grid: {
		display: "grid",
		gridTemplateColumns: {
			default: `repeat(7, ${size.controlLg})`,
			"@media (max-width: 720px)": "repeat(7, 1fr)",
		},
	},
	weekday: {
		alignItems: "center",
		color: color.ink,
		display: "flex",
		fontSize: font.sizeBase,
		height: size.controlLg,
		justifyContent: "center",
	},
	cell: { display: "flex", justifyContent: "center" },
	band: { backgroundColor: color.buttonSecondary },
	roundStart: { borderEndStartRadius: radius.full, borderStartStartRadius: radius.full },
	roundEnd: { borderEndEndRadius: radius.full, borderStartEndRadius: radius.full },
	day: {
		aspectRatio: 1,
		color: color.ink,
		height: { default: size.controlLg, "@media (max-width: 720px)": "auto" },
		width: { default: size.controlLg, "@media (max-width: 720px)": "100%" },
	},
	outside: { opacity: 0.5 },
	selected: {
		backgroundColor: { default: color.accent, ":hover": color.accentHover },
		color: color.onAccent,
	},
});

const weekdays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const months = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December",
];

const firstYear = 2026;
const currentYear = new Date().getFullYear();
export const calendarYears = Array.from({ length: currentYear - firstYear + 1 }, (_, index) => firstYear + index);
export const firstMonth = new Date(firstYear, 0, 1);
export const lastMonth = new Date(currentYear, 11, 1);

type RangeCalendarProps = {
	month: Date;
	onMonthChange: (month: Date) => void;
	minMonth: Date;
	maxMonth: Date;
	from: Date | null;
	to: Date | null;
	onSelect: (from: Date, to: Date | null) => void;
	hovered: Date | null;
	onHover: (day: Date | null) => void;
};

export function RangeCalendar({
	month,
	onMonthChange,
	minMonth,
	maxMonth,
	from,
	to,
	onSelect,
	hovered,
	onHover,
}: RangeCalendarProps) {
	const isMobile = useMediaQuery("(max-width: 720px)");
	const days = eachDayOfInterval({
		start: startOfWeek(month),
		end: endOfWeek(endOfMonth(month)),
	});

	const end = to ?? hovered;
	const bandStart = from && end ? min([from, end]) : null;
	const bandEnd = from && end ? max([from, end]) : null;

	function changeYear(year: number) {
		onMonthChange(clamp(new Date(year, month.getMonth(), 1), { start: minMonth, end: maxMonth }));
	}

	function selectDay(day: Date) {
		if (!from || to) {
			onSelect(day, null);
		} else if (day < from) {
			onSelect(day, from);
		} else {
			onSelect(from, day);
		}
	}

	return (
		<div {...stylex.props(styles.root)}>
			<div {...stylex.props(styles.header)}>
				<Button
					variant="ghost"
					size="icon"
					type="button"
					sx={styles.nav}
					aria-label="Previous month"
					disabled={month <= minMonth}
					onClick={() => onMonthChange(subMonths(month, 1))}
				>
					<ChevronLeft size={16} />
				</Button>
				{isMobile ? (
					<div {...stylex.props(styles.pickers)}>
						<MenuDrawer
							title="Month"
							trigger={
								<Button
									variant="ghost"
									type="button"
									aria-label="Month"
									sx={[styles.picker, styles.pickerFilled]}
								>
									{months[month.getMonth()]}
									<ChevronsUpDown size={16} />
								</Button>
							}
						>
							{months.map((name, index) => {
								const option = new Date(month.getFullYear(), index, 1);
								return (
									<MenuDrawerItem
										key={name}
										selected={month.getMonth() === index}
										disabled={option < minMonth || option > maxMonth}
										onClick={() => onMonthChange(new Date(month.getFullYear(), index, 1))}
									>
										{name}
									</MenuDrawerItem>
								);
							})}
						</MenuDrawer>
						<MenuDrawer
							title="Year"
							trigger={
								<Button variant="ghost" type="button" aria-label="Year" sx={styles.picker}>
									{month.getFullYear()}
									<ChevronsUpDown size={16} />
								</Button>
							}
						>
							{calendarYears.map((year) => (
								<MenuDrawerItem
									key={year}
									selected={month.getFullYear() === year}
									onClick={() => changeYear(year)}
								>
									{year}
								</MenuDrawerItem>
							))}
						</MenuDrawer>
					</div>
				) : (
					<div {...stylex.props(styles.pickers)}>
						<Select
							value={month.getMonth()}
							onValueChange={(value) => {
								if (value !== null) onMonthChange(new Date(month.getFullYear(), value, 1));
							}}
						>
							<SelectTrigger
								chevron={false}
								aria-label="Month"
								sx={[styles.picker, styles.pickerFilled]}
							>
								<SelectValue>{months[month.getMonth()]}</SelectValue>
								<ChevronsUpDown size={16} />
							</SelectTrigger>
							<SelectContent sx={styles.monthMenu}>
								{months.map((name, index) => {
									const option = new Date(month.getFullYear(), index, 1);
									return (
										<SelectItem
											key={name}
											value={index}
											disabled={option < minMonth || option > maxMonth}
										>
											{name}
										</SelectItem>
									);
								})}
							</SelectContent>
						</Select>
						<Select
							value={month.getFullYear()}
							onValueChange={(value) => {
								if (value !== null) changeYear(value);
							}}
						>
							<SelectTrigger chevron={false} aria-label="Year" sx={styles.picker}>
								<SelectValue>{month.getFullYear()}</SelectValue>
								<ChevronsUpDown size={16} />
							</SelectTrigger>
							<SelectContent sx={styles.yearMenu}>
								{calendarYears.map((year) => (
									<SelectItem key={year} value={year}>
										{year}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>
				)}
				<Button
					variant="ghost"
					size="icon"
					type="button"
					sx={styles.nav}
					aria-label="Next month"
					disabled={month >= maxMonth}
					onClick={() => onMonthChange(addMonths(month, 1))}
				>
					<ChevronRight size={16} />
				</Button>
			</div>
			<div {...stylex.props(styles.grid)} onMouseLeave={() => onHover(null)}>
				{weekdays.map((weekday) => (
					<span key={weekday} {...stylex.props(styles.weekday)} aria-hidden>
						{weekday}
					</span>
				))}
				{days.map((day) => {
					const isStart = from !== null && isSameDay(day, from);
					const isEnd = to !== null && isSameDay(day, to);
					const inRange = bandStart !== null && bandEnd !== null && day >= bandStart && day <= bandEnd;
					const isBandStart = bandStart !== null && isSameDay(day, bandStart);
					const isBandEnd = bandEnd !== null && isSameDay(day, bandEnd);
					return (
						<div
							key={day.toISOString()}
							{...stylex.props(
								styles.cell,
								inRange && styles.band,
								(isBandStart || day.getDay() === 0) && styles.roundStart,
								(isBandEnd || day.getDay() === 6) && styles.roundEnd,
							)}
						>
							<Button
								variant="ghost"
								size="icon"
								type="button"
								sx={[
									styles.day,
									!isSameMonth(day, month) && styles.outside,
									(isStart || isEnd) && styles.selected,
								]}
								aria-label={format(day, "EEEE, do MMMM yyyy")}
								aria-pressed={isStart || isEnd}
								onClick={() => selectDay(day)}
								onMouseEnter={() => onHover(day)}
							>
								{format(day, "d")}
							</Button>
						</div>
					);
				})}
			</div>
		</div>
	);
}
