import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { useRef, useState } from "react";
import { color, radius, shadow } from "../tokens.stylex";
import { hoverCard } from "../ui-styles";

const styles = stylex.create({
	track: {
		backgroundColor: color.surfaceMuted,
		borderRadius: radius.full,
		borderWidth: 0,
		boxShadow: { default: "none", ":focus-visible": shadow.focusRing },
		display: "block",
		outline: "none",
		overflow: "hidden",
		padding: 0,
		width: "100%",
	},
	fill: { borderRadius: radius.full, display: "block", height: "100%" },
	card: { minWidth: 200, width: "max-content" },
});

type BudgetBarProps = {
	label: string;
	percent: number;
	note: string;
	noteSx?: stylex.StyleXStyles;
	fillSx: stylex.StyleXStyles;
	sx: stylex.StyleXStyles;
};

export function BudgetBar({ label, percent, note, noteSx, fillSx, sx }: BudgetBarProps) {
	const [open, setOpen] = useState(false);
	const fillRef = useRef<HTMLSpanElement>(null);

	return (
		<TooltipProvider delay={0}>
			<Tooltip open={open} onOpenChange={setOpen} disableHoverablePopup>
				<TooltipTrigger
					sx={[styles.track, sx]}
					closeOnClick={false}
					onClick={() => setOpen(true)}
					aria-label={`${label}, ${percent}%, ${note}`}
				>
					<span
						{...stylex.props(styles.fill, fillSx)}
						ref={fillRef}
						style={{ width: `${Math.min(percent, 100)}%` }}
					/>
				</TooltipTrigger>
				<TooltipContent anchor={fillRef} align="end" sx={[hoverCard.base, styles.card]}>
					<div {...stylex.props(hoverCard.heading)}>
						{label} <span>{percent}%</span>
					</div>
					<p {...stylex.props(hoverCard.note, noteSx)}>{note}</p>
				</TooltipContent>
			</Tooltip>
		</TooltipProvider>
	);
}
