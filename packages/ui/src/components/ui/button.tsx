import { Button as BaseButton } from "@base-ui/react/button";
import * as stylex from "@stylexjs/stylex";
import type { ComponentPropsWithRef } from "react";
import {
	color,
	font,
	motion,
	radius,
	size,
	space,
} from "../../../../../apps/web/src/tokens.stylex";

const styles = stylex.create({
	base: {
		alignItems: "center",
		borderRadius: radius.full,
		borderWidth: 0,
		cursor: "pointer",
		display: "inline-flex",
		fontFamily: "inherit",
		fontSize: font.sizeBase,
		fontWeight: font.weightMedium,
		gap: space.xxs,
		justifyContent: "center",
		transition: {
			default: `background-color ${motion.fast}, border-color ${motion.fast}, color ${motion.fast}, transform ${motion.press}`,
			"@media (prefers-reduced-motion: reduce)": "none",
		},
		whiteSpace: "nowrap",

		":active": {
			transform: {
				default: "scale(0.97)",
				"@media (prefers-reduced-motion: reduce)": "none",
			},
		},

		":disabled": {
			cursor: "not-allowed",
			opacity: 0.5,
		},

		":focus-visible": {
			outlineColor: color.focusOutline,
			outlineOffset: 2,
			outlineStyle: "solid",
			outlineWidth: 2,
		},
	},

	primary: {
		backgroundColor: {
			default: color.accent,
			":hover": color.accentHover,
		},
		color: color.onAccent,
	},

	secondary: {
		backgroundColor: {
			default: color.buttonSecondary,
			":hover": color.buttonSecondaryHover,
		},
		color: color.ink,
	},

	tertiary: {
		backgroundColor: {
			default: "transparent",
			":hover": color.surfaceMuted,
		},
		borderColor: color.lineStrong,
		borderStyle: "solid",
		borderWidth: 1,
		color: color.ink,
	},

	danger: {
		backgroundColor: {
			default: color.negativeFill,
			":hover": color.negativeFillHover,
		},
		color: color.onAccent,
	},

	// Touch screens keep :hover after a tap, so hover styles only apply to real pointers.
	ghost: {
		backgroundColor: {
			default: "transparent",
			":hover": { default: null, "@media (hover: hover)": color.surfaceMuted },
			":active": color.surfaceMuted,
		},
		color: {
			default: color.inkSoft,
			":hover": { default: null, "@media (hover: hover)": color.ink },
			":active": color.ink,
		},
	},

	link: {
		backgroundColor: "transparent",
		borderColor: "transparent",
		color: { default: color.accentText, ":hover": color.accentTextHover },
		minHeight: "auto",
		paddingBlock: 0,
		paddingInline: 0,
		textDecoration: {
			default: "none",
			":hover": "underline",
		},
		textUnderlineOffset: 4,
	},
	icon: {
		flexShrink: 0,
		fontWeight: "inherit",
		gap: "normal",
		transition: {
			default: `background-color ${motion.fast}, border-color ${motion.fast}, color ${motion.fast}, transform ${motion.press}`,
			"@media (prefers-reduced-motion: reduce)": "none",
		},
		// Small targets need a deeper press than text buttons for the feedback to register.
		":active": {
			transform: {
				default: "scale(0.92)",
				"@media (prefers-reduced-motion: reduce)": "none",
			},
		},
	},
	iconTertiary: {
		color: { default: color.inkSoft, ":hover": color.ink },
	},
	iconGhost: {
		color: {
			default: color.inkFaint,
			":hover": { default: null, "@media (hover: hover)": color.ink },
			":active": color.ink,
		},
		transition: {
			default: `background-color ${motion.fast}, color ${motion.fast}, transform ${motion.press}`,
			"@media (prefers-reduced-motion: reduce)": "none",
		},
	},
});

const sizeStyles = stylex.create({
	default: {
		minHeight: size.controlXl,
		paddingInline: space.md,
		paddingInlineStart: { default: null, ":has(> svg:first-child)": space.sm },
	},
	sm: {
		minHeight: size.controlLg,
		paddingInline: space.md,
		paddingInlineStart: { default: null, ":has(> svg:first-child)": space.sm },
	},
	lg: {
		minHeight: size.controlXxl,
		paddingInline: space.xxl,
		paddingInlineStart: { default: null, ":has(> svg:first-child)": space.xl },
	},
	icon: {
		height: size.controlLg,
		width: size.controlLg,
		paddingInline: 0,
	},
	iconSm: {
		height: size.controlXs,
		width: size.controlXs,
		paddingInline: 0,
	},
});

const variantStyles = {
	primary: styles.primary,
	secondary: styles.secondary,
	tertiary: styles.tertiary,
	danger: styles.danger,
	ghost: styles.ghost,
	link: styles.link,
} as const;

type ButtonVariant = keyof typeof variantStyles;
type ButtonSize = keyof typeof sizeStyles;

type ButtonProps = Omit<
	ComponentPropsWithRef<typeof BaseButton>,
	"className" | "style" | "size"
> & {
	variant?: ButtonVariant;
	size?: ButtonSize;
	sx?: stylex.StyleXStyles;
};

export function Button({ variant = "primary", size = "default", sx, ...props }: ButtonProps) {
	const isIcon = size === "icon" || size === "iconSm";
	return (
		<BaseButton
			{...props}
			{...stylex.props(
				styles.base,
				sizeStyles[size],
				variantStyles[variant],
				isIcon && styles.icon,
				isIcon && variant === "tertiary" && styles.iconTertiary,
				isIcon && variant === "ghost" && styles.iconGhost,
				sx,
			)}
		/>
	);
}
