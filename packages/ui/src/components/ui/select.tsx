import { Select as SelectPrimitive } from "@base-ui/react/select";
import * as stylex from "@stylexjs/stylex";
import { Check, ChevronDown } from "lucide-react";
import type { ComponentPropsWithRef, ReactNode } from "react";
import {
	color,
	font,
	layer,
	motion,
	radius,
	shadow,
	size,
	space,
} from "../../../../../apps/web/src/tokens.stylex";

const styles = stylex.create({
	trigger: {
		alignItems: "center",
		backgroundColor: "transparent",
		borderColor: { default: color.lineInput, ":hover": color.lineInputHover },
		borderRadius: radius.full,
		borderStyle: "solid",
		borderWidth: 1,
		color: color.inkSoft,
		cursor: "pointer",
		display: "inline-flex",
		fontFamily: "inherit",
		fontSize: font.sizeBase,
		fontWeight: font.weightMedium,
		gap: space.xs,
		height: size.controlLg,
		paddingInline: space.md,
		transition: {
			default: `border-color ${motion.fast}`,
			"@media (prefers-reduced-motion: reduce)": "none",
		},
		whiteSpace: "nowrap",
		":disabled": { cursor: "not-allowed", opacity: 0.5 },
		":focus-visible": {
			outlineColor: color.focusOutline,
			outlineOffset: 2,
			outlineStyle: "solid",
			outlineWidth: 2,
		},
	},
	triggerOpen: { borderColor: color.lineInputHover },
	triggerIcon: { color: color.inkSoft, display: "inline-flex" },
	value: { flex: 1, textAlign: "start" },
	placeholder: { color: color.inkFaint },
	chevron: {
		color: color.inkSoft,
		display: "inline-flex",
		marginInlineStart: space.xxs,
		transition: {
			default: `transform ${motion.fast}`,
			"@media (prefers-reduced-motion: reduce)": "none",
		},
	},
	chevronOpen: { transform: "rotate(180deg)" },
	positioner: { zIndex: layer.popup },
	content: {
		backgroundColor: color.surfaceRaised,
		borderColor: color.line,
		borderRadius: radius.xxl,
		borderStyle: "solid",
		borderWidth: 1,
		boxShadow: shadow.menu,
		color: color.ink,
		display: "flex",
		flexDirection: "column",
		gap: space.xs,
		maxHeight: "var(--available-height)",
		width: `max(var(--anchor-width), ${size.menuMin})`,
		overflowY: "auto",
		paddingBlock: space.insetXs,
		paddingInline: space.xxs,
		transformOrigin: "var(--transform-origin)",
		transition: {
			default: `opacity ${motion.fast}, transform ${motion.fast}`,
			"@media (prefers-reduced-motion: reduce)": `opacity ${motion.fast}`,
		},
	},
	contentHidden: {
		opacity: 0,
		transform: { default: "scale(0.96)", "@media (prefers-reduced-motion: reduce)": "none" },
	},
	group: { display: "flex", flexDirection: "column", gap: space.xs },
	label: {
		color: color.inkFaint,
		fontSize: font.sizeSm,
		fontWeight: font.weightMedium,
		paddingBlock: space.xxs,
		paddingInline: space.sm,
	},
	item: {
		alignItems: "center",
		borderRadius: radius.full,
		color: color.inkSoft,
		cursor: "pointer",
		display: "flex",
		flexShrink: 0,
		fontSize: font.sizeBase,
		gap: space.xs,
		height: size.controlMd,
		paddingInline: space.sm,
		userSelect: "none",
		":focus": { outlineStyle: "none" },
	},
	itemHighlighted: { backgroundColor: color.surfaceMuted, color: color.ink },
	itemDisabled: { cursor: "not-allowed", opacity: 0.5 },
	itemIcon: { display: "inline-flex" },
	itemText: {
		flex: 1,
		minWidth: 0,
		overflow: "hidden",
		textOverflow: "ellipsis",
		whiteSpace: "nowrap",
	},
	indicator: { color: color.inkSoft, display: "inline-flex" },
	trailing: { color: color.inkSoft, display: "inline-flex" },
	separator: {
		backgroundColor: color.line,
		height: 1,
		marginBlock: space.xxs,
		marginInline: `calc(${space.xxs} * -1)`,
	},
});

export const Select = SelectPrimitive.Root;

type TriggerProps = Omit<
	ComponentPropsWithRef<typeof SelectPrimitive.Trigger>,
	"className" | "style"
> & {
	icon?: ReactNode;
	chevron?: boolean;
	sx?: stylex.StyleXStyles;
};

export function SelectTrigger({ icon, chevron = true, children, sx, ...props }: TriggerProps) {
	return (
		<SelectPrimitive.Trigger
			{...props}
			className={({ open }) =>
				stylex.props(styles.trigger, open && styles.triggerOpen, sx).className
			}
		>
			{icon ? <span {...stylex.props(styles.triggerIcon)}>{icon}</span> : null}
			{children}
			{chevron ? (
				<SelectPrimitive.Icon
					className={({ open }) =>
						stylex.props(styles.chevron, open && styles.chevronOpen).className
					}
				>
					<ChevronDown size={16} />
				</SelectPrimitive.Icon>
			) : null}
		</SelectPrimitive.Trigger>
	);
}

type ValueProps = Omit<
	ComponentPropsWithRef<typeof SelectPrimitive.Value>,
	"className" | "style"
> & {
	sx?: stylex.StyleXStyles;
};

export function SelectValue({ sx, ...props }: ValueProps) {
	return (
		<SelectPrimitive.Value
			{...props}
			className={({ placeholder }) => stylex.props(styles.value, placeholder && styles.placeholder, sx).className}
		/>
	);
}

type PositionerProps = ComponentPropsWithRef<typeof SelectPrimitive.Positioner>;
type ContentProps = Omit<
	ComponentPropsWithRef<typeof SelectPrimitive.Popup>,
	"className" | "style"
> &
	Pick<
		PositionerProps,
		| "align"
		| "alignItemWithTrigger"
		| "alignOffset"
		| "anchor"
		| "collisionAvoidance"
		| "collisionPadding"
		| "side"
		| "sideOffset"
		| "sticky"
	> & { sx?: stylex.StyleXStyles };

export function SelectContent({
	align = "start",
	alignItemWithTrigger = false,
	alignOffset,
	anchor,
	children,
	collisionAvoidance,
	collisionPadding,
	side = "bottom",
	sideOffset = 6,
	sticky,
	sx,
	...props
}: ContentProps) {
	return (
		<SelectPrimitive.Portal>
			<SelectPrimitive.Positioner
				{...stylex.props(styles.positioner)}
				align={align}
				alignItemWithTrigger={alignItemWithTrigger}
				alignOffset={alignOffset}
				anchor={anchor}
				collisionAvoidance={collisionAvoidance}
				collisionPadding={collisionPadding}
				side={side}
				sideOffset={sideOffset}
				sticky={sticky}
			>
				<SelectPrimitive.Popup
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
				</SelectPrimitive.Popup>
			</SelectPrimitive.Positioner>
		</SelectPrimitive.Portal>
	);
}

type GroupProps = Omit<
	ComponentPropsWithRef<typeof SelectPrimitive.Group>,
	"className" | "style"
> & {
	sx?: stylex.StyleXStyles;
};

export function SelectGroup({ sx, ...props }: GroupProps) {
	return <SelectPrimitive.Group {...props} {...stylex.props(styles.group, sx)} />;
}

type LabelProps = Omit<
	ComponentPropsWithRef<typeof SelectPrimitive.GroupLabel>,
	"className" | "style"
> & {
	sx?: stylex.StyleXStyles;
};

export function SelectLabel({ sx, ...props }: LabelProps) {
	return <SelectPrimitive.GroupLabel {...props} {...stylex.props(styles.label, sx)} />;
}

type ItemProps = Omit<ComponentPropsWithRef<typeof SelectPrimitive.Item>, "className" | "style"> & {
	icon?: ReactNode;
	trailing?: ReactNode;
	sx?: stylex.StyleXStyles;
};

export function SelectItem({ icon, trailing, children, sx, ...props }: ItemProps) {
	return (
		<SelectPrimitive.Item
			{...props}
			className={({ highlighted, disabled }) =>
				stylex.props(
					styles.item,
					highlighted && styles.itemHighlighted,
					disabled && styles.itemDisabled,
					sx,
				).className
			}
		>
			{icon ? <span {...stylex.props(styles.itemIcon)}>{icon}</span> : null}
			<SelectPrimitive.ItemText {...stylex.props(styles.itemText)}>
				{children}
			</SelectPrimitive.ItemText>
			{trailing ? (
				<span {...stylex.props(styles.trailing)}>{trailing}</span>
			) : (
				<SelectPrimitive.ItemIndicator {...stylex.props(styles.indicator)}>
					<Check size={16} />
				</SelectPrimitive.ItemIndicator>
			)}
		</SelectPrimitive.Item>
	);
}

type SeparatorProps = Omit<
	ComponentPropsWithRef<typeof SelectPrimitive.Separator>,
	"className" | "style"
> & {
	sx?: stylex.StyleXStyles;
};

export function SelectSeparator({ sx, ...props }: SeparatorProps) {
	return <SelectPrimitive.Separator {...props} {...stylex.props(styles.separator, sx)} />;
}
