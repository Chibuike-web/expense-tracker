import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import * as stylex from "@stylexjs/stylex";
import type { ComponentPropsWithRef } from "react";
import {
	color,
	font,
	layer,
	motion,
	radius,
	space,
} from "../../../../../apps/web/src/tokens.stylex";

const styles = stylex.create({
	positioner: { zIndex: layer.tooltip },
	content: {
		backgroundColor: color.surfaceRaised,
		borderColor: color.line,
		borderRadius: radius.full,
		borderStyle: "solid",
		borderWidth: 1,
		color: color.ink,
		fontFamily: "inherit",
		fontSize: font.sizeSm,
		fontWeight: font.weightMedium,
		lineHeight: font.lineSm,
		paddingBlock: space.xxs,
		paddingInline: space.xs,
		pointerEvents: "none",
		transformOrigin: "var(--transform-origin)",
		transition: `opacity ${motion.fast}, transform ${motion.fast}`,
		whiteSpace: "nowrap",
	},
	contentHidden: { opacity: 0, transform: "scale(0.96)" },
	contentInstant: { transition: "none" },
});

export const TooltipProvider = BaseTooltip.Provider;
export const Tooltip = BaseTooltip.Root;

type TriggerProps = Omit<
	ComponentPropsWithRef<typeof BaseTooltip.Trigger>,
	"className" | "style"
> & {
	sx?: stylex.StyleXStyles;
};

export function TooltipTrigger({ sx, ...props }: TriggerProps) {
	return <BaseTooltip.Trigger {...props} {...stylex.props(sx)} />;
}

type PositionerProps = ComponentPropsWithRef<typeof BaseTooltip.Positioner>;
type ContentProps = Omit<ComponentPropsWithRef<typeof BaseTooltip.Popup>, "className" | "style"> &
	Pick<
		PositionerProps,
		"align" | "alignOffset" | "anchor" | "collisionPadding" | "side" | "sideOffset"
	> & {
		sx?: stylex.StyleXStyles;
	};

export function TooltipContent({
	align = "center",
	alignOffset,
	anchor,
	children,
	collisionPadding,
	side = "top",
	sideOffset = 4,
	sx,
	...props
}: ContentProps) {
	return (
		<BaseTooltip.Portal>
			<BaseTooltip.Positioner
				{...stylex.props(styles.positioner)}
				align={align}
				alignOffset={alignOffset}
				anchor={anchor}
				collisionPadding={collisionPadding}
				side={side}
				sideOffset={sideOffset}
			>
				<BaseTooltip.Popup
					{...props}
					className={({ transitionStatus, instant }) =>
						stylex.props(
							styles.content,
							(transitionStatus === "starting" || transitionStatus === "ending") &&
								styles.contentHidden,
							instant !== undefined && styles.contentInstant,
							sx,
						).className
					}
				>
					{children}
				</BaseTooltip.Popup>
			</BaseTooltip.Positioner>
		</BaseTooltip.Portal>
	);
}
