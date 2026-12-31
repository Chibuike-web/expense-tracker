import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { useState } from "react";
import { radius, shadow } from "../tokens.stylex";
import { hoverCard } from "../ui-styles";
import { ProgressBar } from "./progress-bar";

const styles = stylex.create({
	trigger: {
		backgroundColor: "transparent",
		borderRadius: radius.sm,
		borderWidth: 0,
		boxShadow: { default: "none", ":focus-visible": shadow.focusRing },
		display: "block",
		outline: "none",
		padding: 0,
		width: "100%",
	},
	card: { minWidth: 200, width: "max-content" },
});

type BudgetBarProps = {
	label: string;
	spent: number;
	limit: number;
	note: string;
	noteSx?: stylex.StyleXStyles;
	fillSx: stylex.StyleXStyles;
	sx: stylex.StyleXStyles;
};

export function BudgetBar({ label, spent, limit, note, noteSx, fillSx, sx }: BudgetBarProps) {
	const [open, setOpen] = useState(false);
	const percent = Math.round((spent / limit) * 100);

	return (
		<TooltipProvider delay={0}>
			<Tooltip open={open} onOpenChange={setOpen} disableHoverablePopup>
				<TooltipTrigger
					sx={[styles.trigger, sx]}
					closeOnClick={false}
					onClick={() => setOpen(true)}
					aria-label={`${label}, ${percent}%, ${note}`}
				>
					<ProgressBar value={spent} max={limit} fillSx={fillSx} />
				</TooltipTrigger>
				<TooltipContent sx={[hoverCard.base, styles.card]}>
					<div {...stylex.props(hoverCard.heading)}>
						{label} <span>{percent}%</span>
					</div>
					<p {...stylex.props(hoverCard.note, noteSx)}>{note}</p>
				</TooltipContent>
			</Tooltip>
		</TooltipProvider>
	);
}
