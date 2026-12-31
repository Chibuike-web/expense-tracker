import {
	Button,
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@expensetracker/ui";
import { Calendar, ChevronDown, ChevronRight } from "lucide-react";
import * as stylex from "@stylexjs/stylex";
import { useState } from "react";
import { useMediaQuery } from "../hooks/use-media-query";
import { color } from "../tokens.stylex";
import { type DateRange, type Period, formatRange, periods } from "../utils/date-ranges";
import { DateRangeDialog } from "./date-range-dialog";
import { MenuDrawer, MenuDrawerItem } from "./menu-drawer";

const styles = stylex.create({
	trigger: {
		backgroundColor: { default: "transparent", ":hover": color.surfaceMuted },
		minWidth: 0,
	},
	triggerValue: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" },
});

type PeriodPickerProps = {
	value: Period | "custom";
	range: DateRange;
	onPeriodChange: (period: Period) => void;
	onRangeApply: (range: DateRange) => void;
};

export function PeriodPicker({ value, range, onPeriodChange, onRangeApply }: PeriodPickerProps) {
	const isMobile = useMediaQuery("(max-width: 720px)");
	const [drawerOpen, setDrawerOpen] = useState(false);
	const [rangeOpen, setRangeOpen] = useState(false);
	const label = formatRange(range);

	if (drawerOpen && !isMobile) setDrawerOpen(false);

	const rangeDialog = (
		<DateRangeDialog
			open={rangeOpen}
			onOpenChange={setRangeOpen}
			initialRange={range}
			onApply={(next) => {
				onRangeApply(next);
				setRangeOpen(false);
				setDrawerOpen(false);
			}}
		/>
	);

	if (isMobile) {
		return (
			<MenuDrawer
				title="Reporting period"
				open={drawerOpen}
				onOpenChange={setDrawerOpen}
				trigger={
					<Button variant="tertiary" size="sm" sx={styles.trigger} aria-label="Reporting period">
						<Calendar size={16} />
						<span {...stylex.props(styles.triggerValue)}>{label}</span>
						<ChevronDown size={16} />
					</Button>
				}
			>
				{periods.map((period) => (
					<MenuDrawerItem
						key={period.value}
						icon={<Calendar size={16} />}
						selected={value === period.value}
						onClick={() => onPeriodChange(period.value)}
					>
						{period.label}
					</MenuDrawerItem>
				))}
				<MenuDrawerItem
					icon={<Calendar size={16} />}
					trailing={<ChevronRight size={16} />}
					keepOpen
					onClick={() => setRangeOpen(true)}
				>
					Custom date range
				</MenuDrawerItem>
				{rangeDialog}
			</MenuDrawer>
		);
	}

	return (
		<>
			<Select
				value={value}
				onValueChange={(next) => {
					if (next && next !== "custom") onPeriodChange(next);
				}}
			>
				<SelectTrigger
					icon={<Calendar size={16} />}
					aria-label="Reporting period"
					sx={styles.trigger}
				>
					<SelectValue sx={styles.triggerValue}>{label}</SelectValue>
				</SelectTrigger>
				<SelectContent>
					{periods.map((period) => (
						<SelectItem key={period.value} value={period.value} icon={<Calendar size={16} />}>
							{period.label}
						</SelectItem>
					))}
					<SelectItem
						value="custom"
						icon={<Calendar size={16} />}
						trailing={<ChevronRight size={16} />}
						onClick={() => setRangeOpen(true)}
					>
						Custom date range
					</SelectItem>
				</SelectContent>
			</Select>
			{rangeDialog}
		</>
	);
}
