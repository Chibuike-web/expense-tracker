import { Menu } from "@base-ui/react/menu";
import * as stylex from "@stylexjs/stylex";
import { Check, ChevronRight } from "lucide-react";
import type { ComponentPropsWithRef } from "react";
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
		backgroundColor: { default: "transparent", ":hover": color.sidebarHover },
		borderRadius: radius.lg,
		color: color.ink,
		cursor: "pointer",
		display: "flex",
		textAlign: "left",
		width: "100%",
		":focus-visible": {
			outlineColor: color.accentRing,
			outlineOffset: 2,
			outlineStyle: "solid",
			outlineWidth: 2,
		},
	},
	positioner: { zIndex: layer.popup },
	content: {
		backgroundColor: color.surfaceRaised,
		borderColor: color.line,
		borderRadius: radius.xxl,
		borderStyle: "solid",
		borderWidth: 1,
		boxShadow: shadow.menu,
		color: color.ink,
		padding: space.xxs,
		transformOrigin: "var(--transform-origin)",
		transition: `opacity ${motion.fast}, transform ${motion.fast}`,
		width: `max(var(--anchor-width), ${size.menuMin})`,
	},
	contentHidden: { opacity: 0, transform: "scale(0.96)" },
	group: { display: "flex", flexDirection: "column", gap: space.xxs },
	label: {
		color: color.ink,
		fontFamily: "inherit",
		fontSize: font.sizeBase,
		fontWeight: font.weightMedium,
		paddingInline: space.insetSm,
		paddingBlock: space.xs,
	},
	item: {
		alignItems: "center",
		backgroundColor: {
			default: "transparent",
			":hover": color.surfaceMuted,
			":focus": color.surfaceMuted,
		},
		borderRadius: radius.full,
		color: { default: color.inkSoft, ":hover": color.ink, ":focus": color.ink },
		cursor: "pointer",
		display: "flex",
		fontFamily: "inherit",
		fontSize: font.sizeBase,
		gap: space.sm,
		height: size.controlMd,
		paddingInline: space.sm,
		width: "100%",
		":focus": { outlineStyle: "none" },
		":disabled": { cursor: "not-allowed", opacity: 0.5 },
	},
	itemOpen: { backgroundColor: color.surfaceMuted, color: color.ink },
	itemEnd: { display: "inline-flex", marginInlineStart: "auto" },
	destructive: {
		backgroundColor: {
			default: "transparent",
			":hover": color.negativeSoft,
			":focus": color.negativeSoft,
		},
		color: color.negative,
	},
	separator: {
		backgroundColor: color.line,
		height: 1,
		marginBlock: space.insetXs,
		marginInline: `calc(${space.insetXs} * -1)`,
	},
});

export const DropdownMenu = Menu.Root;
export const DropdownMenuSub = Menu.SubmenuRoot;

type TriggerProps = Omit<ComponentPropsWithRef<typeof Menu.Trigger>, "className" | "style"> & {
	sx?: stylex.StyleXStyles;
};

export function DropdownMenuTrigger({ sx, ...props }: TriggerProps) {
	return <Menu.Trigger {...props} {...stylex.props(!props.render && styles.trigger, sx)} />;
}

type PositionerProps = ComponentPropsWithRef<typeof Menu.Positioner>;
type ContentProps = Omit<ComponentPropsWithRef<typeof Menu.Popup>, "className" | "style"> &
	Pick<
		PositionerProps,
		| "align"
		| "alignOffset"
		| "anchor"
		| "collisionAvoidance"
		| "collisionBoundary"
		| "collisionPadding"
		| "positionMethod"
		| "side"
		| "sideOffset"
		| "sticky"
	> & { sx?: stylex.StyleXStyles };

export function DropdownMenuContent({
	align = "start",
	alignOffset,
	anchor,
	children,
	collisionAvoidance,
	collisionBoundary,
	collisionPadding,
	positionMethod,
	side = "bottom",
	sideOffset = 12,
	sticky,
	sx,
	...props
}: ContentProps) {
	return (
		<Menu.Portal>
			<Menu.Positioner
				{...stylex.props(styles.positioner)}
				align={align}
				alignOffset={alignOffset}
				anchor={anchor}
				collisionAvoidance={collisionAvoidance}
				collisionBoundary={collisionBoundary}
				collisionPadding={collisionPadding}
				positionMethod={positionMethod}
				side={side}
				sideOffset={sideOffset}
				sticky={sticky}
			>
				<Menu.Popup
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
				</Menu.Popup>
			</Menu.Positioner>
		</Menu.Portal>
	);
}

type GroupProps = Omit<ComponentPropsWithRef<typeof Menu.Group>, "className" | "style"> & {
	sx?: stylex.StyleXStyles;
};

export function DropdownMenuGroup({ sx, ...props }: GroupProps) {
	return <Menu.Group {...props} {...stylex.props(styles.group, sx)} />;
}

type LabelProps = Omit<ComponentPropsWithRef<typeof Menu.GroupLabel>, "className" | "style"> & {
	sx?: stylex.StyleXStyles;
};

export function DropdownMenuLabel({ sx, ...props }: LabelProps) {
	return <Menu.GroupLabel {...props} {...stylex.props(styles.label, sx)} />;
}

type ItemProps = Omit<ComponentPropsWithRef<typeof Menu.Item>, "className" | "style"> & {
	variant?: "default" | "destructive";
	sx?: stylex.StyleXStyles;
};

export function DropdownMenuItem({ variant = "default", sx, ...props }: ItemProps) {
	return (
		<Menu.Item
			{...props}
			{...stylex.props(styles.item, variant === "destructive" && styles.destructive, sx)}
		/>
	);
}

type SubTriggerProps = Omit<ComponentPropsWithRef<typeof Menu.SubmenuTrigger>, "className" | "style">;

export function DropdownMenuSubTrigger({ children, ...props }: SubTriggerProps) {
	return (
		<Menu.SubmenuTrigger
			{...props}
			className={({ open }) => stylex.props(styles.item, open && styles.itemOpen).className}
		>
			{children}
			<span {...stylex.props(styles.itemEnd)}>
				<ChevronRight size={16} />
			</span>
		</Menu.SubmenuTrigger>
	);
}

type RadioGroupProps = Omit<ComponentPropsWithRef<typeof Menu.RadioGroup>, "className" | "style">;

export function DropdownMenuRadioGroup(props: RadioGroupProps) {
	return <Menu.RadioGroup {...props} {...stylex.props(styles.group)} />;
}

type RadioItemProps = Omit<ComponentPropsWithRef<typeof Menu.RadioItem>, "className" | "style">;

export function DropdownMenuRadioItem({ children, ...props }: RadioItemProps) {
	return (
		<Menu.RadioItem {...props} {...stylex.props(styles.item)}>
			{children}
			<Menu.RadioItemIndicator {...stylex.props(styles.itemEnd)}>
				<Check size={16} />
			</Menu.RadioItemIndicator>
		</Menu.RadioItem>
	);
}

type SeparatorProps = Omit<ComponentPropsWithRef<typeof Menu.Separator>, "className" | "style"> & {
	sx?: stylex.StyleXStyles;
};

export function DropdownMenuSeparator({ sx, ...props }: SeparatorProps) {
	return <Menu.Separator {...props} {...stylex.props(styles.separator, sx)} />;
}
