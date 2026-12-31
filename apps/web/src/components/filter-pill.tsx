import { Button, Popover, PopoverContent, PopoverTrigger } from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { Plus, X } from "lucide-react";
import { type ReactNode, useRef } from "react";
import { useMediaQuery } from "../hooks/use-media-query";
import { color, radius, size, space } from "../tokens.stylex";
import { MenuDrawer } from "./menu-drawer";

const styles = stylex.create({
	pill: {
		alignItems: "center",
		borderColor: color.line,
		borderRadius: radius.full,
		borderStyle: "dashed",
		borderWidth: 1,
		display: "inline-flex",
		height: size.controlLg,
	},
	pillActive: { borderStyle: "solid" },
	trigger: { height: "100%", minHeight: 0, paddingInline: space.sm },
	triggerActive: { color: color.ink, paddingInlineStart: space.xxs },
	clear: { marginInlineStart: space.xxs },
	value: {
		borderInlineStartColor: color.line,
		borderInlineStartStyle: "solid",
		borderInlineStartWidth: 1,
		color: color.accentText,
		marginInlineStart: space.xxs,
		paddingInlineStart: space.xs,
	},
	popup: { padding: space.xs },
});

type FilterPillProps = {
	label: string;
	value: string;
	onClear: () => void;
	children: ReactNode;
};

export function FilterPill({ label, value, onClear, children }: FilterPillProps) {
	const isMobile = useMediaQuery("(max-width: 720px)");
	const pillRef = useRef<HTMLDivElement>(null);

	const trigger = (
		<Button variant="ghost" type="button" sx={[styles.trigger, value !== "" && styles.triggerActive]}>
			{value === "" && <Plus size={14} />}
			{label}
			{value !== "" && <span {...stylex.props(styles.value)}>{value}</span>}
		</Button>
	);

	return (
		<div {...stylex.props(styles.pill, value !== "" && styles.pillActive)} ref={pillRef}>
			{value !== "" && (
				<Button
					variant="ghost"
					size="iconSm"
					type="button"
					sx={styles.clear}
					aria-label={`Remove ${label.toLowerCase()} filter`}
					onClick={onClear}
				>
					<X size={14} />
				</Button>
			)}
			{isMobile ? (
				<MenuDrawer title={label} trigger={trigger}>
					{children}
				</MenuDrawer>
			) : (
				<Popover>
					<PopoverTrigger render={trigger} />
					<PopoverContent align="start" anchor={pillRef} aria-label={label} sx={styles.popup}>
						{children}
					</PopoverContent>
				</Popover>
			)}
		</div>
	);
}
