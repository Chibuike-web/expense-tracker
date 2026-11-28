import {
	Button,
	Drawer,
	DrawerClose,
	DrawerPopup,
	DrawerTitle,
	DrawerTrigger,
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@expensetracker/ui";
import { Calendar, Check, ChevronDown, ChevronRight, X } from "lucide-react";
import * as stylex from "@stylexjs/stylex";
import { useState } from "react";
import { useMediaQuery } from "../hooks/use-media-query";
import { type DateRange, type Period, formatRange, periods } from "../utils/date-ranges";
import { DateRangeDialog } from "./date-range-dialog";
import { color, space } from "../tokens.stylex";
import { sheet } from "../ui-styles";

const styles = stylex.create({
	trigger: { minWidth: 0 },
	triggerValue: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" },
	list: {
		display: "flex",
		flexDirection: "column",
		gap: 2,
		paddingBlockEnd: space.sm,
		paddingBlockStart: space.xxs,
		paddingInline: space.sm,
	},
	row: {
		gap: space.xs,
		justifyContent: "flex-start",
		paddingInline: space.insetMd,
		width: "100%",
	},
	trailing: { color: color.inkSoft, display: "inline-flex", marginLeft: "auto" },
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
			<Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
				<DrawerTrigger
					render={
						<Button variant="secondary" size="sm" sx={styles.trigger} aria-label="Reporting period" />
					}
				>
					<Calendar size={16} />
					<span {...stylex.props(styles.triggerValue)}>{label}</span>
					<ChevronDown size={16} />
				</DrawerTrigger>
				<DrawerPopup>
					<div {...stylex.props(sheet.header, sheet.drawerHeader)}>
						<DrawerTitle sx={sheet.title}>Reporting period</DrawerTitle>
						<DrawerClose
							render={
								<Button variant="ghost" size="iconSm" sx={[sheet.iconButton, sheet.iconEnd]} />
							}
							aria-label="Close"
						>
							<X size={14} />
						</DrawerClose>
					</div>
					<div {...stylex.props(styles.list)}>
						{periods.map((period) => (
							<Button
								key={period.value}
								variant="ghost"
								size="sm"
								sx={styles.row}
								aria-pressed={value === period.value}
								onClick={() => {
									onPeriodChange(period.value);
									setDrawerOpen(false);
								}}
							>
								<Calendar size={16} />
								{period.label}
								{value === period.value ? (
									<span {...stylex.props(styles.trailing)}>
										<Check size={16} />
									</span>
								) : null}
							</Button>
						))}
						<Button
							variant="ghost"
							size="sm"
							sx={styles.row}
							onClick={() => setRangeOpen(true)}
						>
							<Calendar size={16} />
							Custom date range
							<span {...stylex.props(styles.trailing)}>
								<ChevronRight size={16} />
							</span>
						</Button>
					</div>
					{rangeDialog}
				</DrawerPopup>
			</Drawer>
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
