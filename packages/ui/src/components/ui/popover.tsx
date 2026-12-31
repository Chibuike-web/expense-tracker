import { Popover as BasePopover } from "@base-ui/react/popover";
import * as stylex from "@stylexjs/stylex";
import type { ComponentPropsWithRef } from "react";
import { color, layer, motion, radius, shadow } from "../../../../../apps/web/src/tokens.stylex";

const styles = stylex.create({
	positioner: { zIndex: layer.popup },
	content: {
		backgroundColor: color.surfaceRaised,
		borderColor: color.line,
		borderRadius: radius.xxxl,
		borderStyle: "solid",
		borderWidth: 1,
		boxShadow: shadow.menu,
		color: color.ink,
		overflow: "hidden",
		transformOrigin: "var(--transform-origin)",
		transition: {
			default: `opacity ${motion.fast}, transform ${motion.fast}`,
			"@media (prefers-reduced-motion: reduce)": `opacity ${motion.fast}`,
		},
		":focus": { outlineStyle: "none" },
	},
	contentHidden: {
		opacity: 0,
		transform: { default: "scale(0.96)", "@media (prefers-reduced-motion: reduce)": "none" },
	},
});

export const Popover = BasePopover.Root;

type TriggerProps = Omit<
	ComponentPropsWithRef<typeof BasePopover.Trigger>,
	"className" | "style"
> & {
	sx?: stylex.StyleXStyles;
};

export function PopoverTrigger({ sx, ...props }: TriggerProps) {
	return <BasePopover.Trigger {...props} {...stylex.props(sx)} />;
}

type PositionerProps = ComponentPropsWithRef<typeof BasePopover.Positioner>;
type ContentProps = Omit<ComponentPropsWithRef<typeof BasePopover.Popup>, "className" | "style"> &
	Pick<PositionerProps, "align" | "alignOffset" | "anchor" | "collisionPadding" | "side" | "sideOffset"> & {
		sx?: stylex.StyleXStyles;
	};

export function PopoverContent({
	align = "center",
	alignOffset,
	anchor,
	children,
	collisionPadding = 12,
	side = "bottom",
	sideOffset = 6,
	sx,
	...props
}: ContentProps) {
	return (
		<BasePopover.Portal>
			<BasePopover.Positioner
				{...stylex.props(styles.positioner)}
				align={align}
				alignOffset={alignOffset}
				anchor={anchor}
				collisionPadding={collisionPadding}
				side={side}
				sideOffset={sideOffset}
			>
				<BasePopover.Popup
					{...props}
					className={({ transitionStatus }) =>
						stylex.props(
							styles.content,
							(transitionStatus === "starting" || transitionStatus === "ending") &&
								styles.contentHidden,
							sx,
						).className
					}
				>
					{children}
				</BasePopover.Popup>
			</BasePopover.Positioner>
		</BasePopover.Portal>
	);
}

type TitleProps = Omit<ComponentPropsWithRef<typeof BasePopover.Title>, "className" | "style"> & {
	sx?: stylex.StyleXStyles;
};

export function PopoverTitle({ sx, ...props }: TitleProps) {
	return <BasePopover.Title {...props} {...stylex.props(sx)} />;
}

type CloseProps = Omit<ComponentPropsWithRef<typeof BasePopover.Close>, "className" | "style"> & {
	sx?: stylex.StyleXStyles;
};

export function PopoverClose({ sx, ...props }: CloseProps) {
	return <BasePopover.Close {...props} {...stylex.props(sx)} />;
}
