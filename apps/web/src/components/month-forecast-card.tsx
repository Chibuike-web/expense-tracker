import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { type KeyboardEvent, useState } from "react";
import { color, font, radius, shadow, space } from "../tokens.stylex";
import { hoverCard } from "../ui-styles";

const styles = stylex.create({
	card: {
		borderColor: color.line,
		borderRadius: radius.lg,
		borderStyle: "solid",
		borderWidth: 1,
		display: "flex",
		flexDirection: "column",
		padding: space.lg,
	},
	title: { color: color.ink, fontSize: font.sizeBase, fontWeight: font.weightSemibold },
	summary: { color: color.inkFaint, fontSize: font.sizeSm, marginTop: space.xxs },
	figure: {
		color: color.ink,
		fontSize: font.sizeXl,
		fontVariantNumeric: "tabular-nums",
		fontWeight: font.weightSemibold,
		marginRight: space.xxs,
	},
	chart: {
		display: "flex",
		flexGrow: 1,
		marginTop: space.xl,
		minHeight: 88,
	},
	day: {
		alignItems: "flex-end",
		backgroundColor: "transparent",
		borderRadius: radius.sm,
		borderWidth: 0,
		boxShadow: { default: "none", ":focus-visible": shadow.focusRing },
		display: "flex",
		flex: 1,
		justifyContent: "center",
		outline: "none",
		padding: 0,
	},
	bar: { backgroundColor: color.accent, width: "70%" },
	coming: { backgroundColor: color.accentBorder },
	overBudget: { backgroundColor: color.tagAmber },
	open: { backgroundColor: `color-mix(in oklch, ${color.ink} 6%, transparent)` },
	axis: {
		color: color.inkFaint,
		display: "flex",
		fontSize: font.sizeSm,
		justifyContent: "space-between",
		lineHeight: font.lineSm,
		marginTop: space.xs,
	},
	dayCard: { width: 200 },
	noteOver: { color: color.warning },
});

const naira = new Intl.NumberFormat("en-NG", {
	style: "currency",
	currency: "NGN",
	maximumFractionDigits: 0,
});

type MonthForecastCardProps = {
	month: string;
	shortMonth: string;
	daysInMonth: number;
	budget: number;
	dailySpend: number[];
	bills: Record<number, number>;
};

export function MonthForecastCard({
	month,
	shortMonth,
	daysInMonth,
	budget,
	dailySpend,
	bills,
}: MonthForecastCardProps) {
	const [openDay, setOpenDay] = useState<string | null>(null);

	const today = dailySpend.length;
	const spent = dailySpend.reduce((sum, amount) => sum + amount, 0);
	let paidBills = 0;
	for (let day = 1; day <= today; day++) paidBills += bills[day] ?? 0;
	const everydaySpend = (spent - paidBills) / today;

	const totals = [...dailySpend];
	for (let index = 1; index < daysInMonth; index++) {
		const amount = dailySpend[index] ?? everydaySpend + (bills[index + 1] ?? 0);
		totals[index] = totals[index - 1] + amount;
	}

	const days = totals.map((total, index) => {
		const rounded = Math.round(total / 100) * 100;
		const isOver = rounded > budget;
		const difference = naira.format(Math.abs(budget - rounded));
		return {
			label: `${shortMonth} ${index + 1}`,
			total: rounded,
			isOver,
			difference,
			note: isOver ? `${difference} over budget` : `${difference} left`,
		};
	});
	const lastDay = days[days.length - 1];
	const firstOver = days.find((day) => day.isOver);
	const tallest = Math.max(budget, lastDay.total);

	let figure = `${lastDay.difference} left`;
	let note = "at the end of the month";
	if (firstOver) {
		figure = `${lastDay.difference} over`;
		note = `budget runs out ${firstOver.label}`;
	}

	function changeOpen(day: string, open: boolean) {
		if (open) setOpenDay(day);
		else setOpenDay((current) => (current === day ? null : current));
	}

	function moveFocus(event: KeyboardEvent<HTMLDivElement>) {
		const day = document.activeElement;
		if (event.key === "ArrowLeft") (day?.previousElementSibling as HTMLElement | null)?.focus();
		if (event.key === "ArrowRight") (day?.nextElementSibling as HTMLElement | null)?.focus();
	}

	return (
		<article {...stylex.props(styles.card)}>
			<h2 {...stylex.props(styles.title)}>{month} forecast</h2>
			<p {...stylex.props(styles.summary)}>
				<strong {...stylex.props(styles.figure)}>{figure}</strong> {note}
			</p>
			<TooltipProvider delay={0}>
				<div
					{...stylex.props(styles.chart)}
					role="group"
					aria-label={`${month} spending by day`}
					onKeyDown={moveFocus}
				>
					{days.map((day, index) => (
						<Tooltip
							key={day.label}
							open={openDay === day.label}
							onOpenChange={(open) => changeOpen(day.label, open)}
							disableHoverablePopup
						>
							<TooltipTrigger
								sx={[styles.day, day.label === openDay && styles.open]}
								closeOnClick={false}
								onClick={() => setOpenDay(day.label)}
								tabIndex={index === today - 1 ? 0 : -1}
								aria-label={`${day.label}, ${naira.format(day.total)}, ${day.note}`}
							>
								<span
									{...stylex.props(
										styles.bar,
										index >= today && styles.coming,
										day.isOver && styles.overBudget,
									)}
									style={{ height: `${(day.total / tallest) * 100}%` }}
								/>
							</TooltipTrigger>
							<TooltipContent
								sx={[hoverCard.base, styles.dayCard]}
								side={index < days.length / 2 ? "right" : "left"}
							>
								<div {...stylex.props(hoverCard.heading)}>
									{day.label} <span>{naira.format(day.total)}</span>
								</div>
								<p {...stylex.props(hoverCard.note, day.isOver && styles.noteOver)}>{day.note}</p>
							</TooltipContent>
						</Tooltip>
					))}
				</div>
			</TooltipProvider>
			<div {...stylex.props(styles.axis)}>
				<span>{days[0].label}</span>
				<span>{lastDay.label}</span>
			</div>
		</article>
	);
}
