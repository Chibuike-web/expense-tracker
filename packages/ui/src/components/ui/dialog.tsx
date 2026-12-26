import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import * as stylex from "@stylexjs/stylex";
import type { ComponentPropsWithRef } from "react";
import {
	color,
	font,
	layer,
	motion,
	radius,
	shadow,
	space,
} from "../../../../../apps/web/src/tokens.stylex";

const styles = stylex.create({
	backdrop: {
		backgroundColor: color.overlay,
		inset: 0,
		position: "fixed",
		transition: `opacity ${motion.slow}`,
		zIndex: layer.backdrop,
	},
	backdropHidden: { opacity: 0 },
	content: {
		backgroundColor: color.surfaceRaised,
		borderColor: color.line,
		borderRadius: radius.xxxl,
		borderStyle: "solid",
		borderWidth: 1,
		boxShadow: shadow.menu,
		color: color.ink,
		display: "flex",
		flexDirection: "column",
		left: "50%",
		maxHeight: `calc(100dvh - ${space.xxl})`,
		maxWidth: `calc(100vw - ${space.xxl})`,
		overflow: "hidden",
		position: "fixed",
		top: "50%",
		transform: "translate(-50%, -50%)",
		transition: {
			default: `opacity ${motion.slow}, transform ${motion.slow}`,
			"@media (prefers-reduced-motion: reduce)": `opacity ${motion.slow}`,
		},
		zIndex: layer.modal,
		":focus": { outlineStyle: "none" },
	},
	contentHidden: {
		opacity: 0,
		transform: {
			default: "translate(-50%, -50%) scale(0.96)",
			"@media (prefers-reduced-motion: reduce)": "translate(-50%, -50%)",
		},
	},
	header: {
		alignItems: "center",
		borderBottomColor: color.line,
		borderBottomStyle: "solid",
		borderBottomWidth: 1,
		display: "flex",
		flexShrink: 0,
		gap: space.sm,
		justifyContent: "space-between",
		paddingInlineStart: space.md,
		paddingInlineEnd: space.sm,
		height: 56,
	},
	title: {
		fontSize: font.sizeBase,
		fontWeight: font.weightSemibold,
		lineHeight: font.leadingTight,
	},
	description: { color: color.inkSoft, fontSize: font.sizeBase, margin: 0 },
	body: {
		display: "flex",
		flex: 1,
		flexDirection: "column",
		gap: space.lg,
		minHeight: 0,
		overflowY: "auto",
	},
	footer: {
		display: "flex",
		gap: space.sm,
		justifyContent: "flex-end",
		padding: space.md,
	},
});

export const Dialog = DialogPrimitive.Root;
export const AlertDialog = AlertDialogPrimitive.Root;
export { DialogPrimitive };

type TriggerProps = Omit<
	ComponentPropsWithRef<typeof DialogPrimitive.Trigger>,
	"className" | "style"
> & {
	sx?: stylex.StyleXStyles;
};

export function DialogTrigger({ sx, ...props }: TriggerProps) {
	return <DialogPrimitive.Trigger {...props} {...stylex.props(sx)} />;
}

type ContentProps = Omit<
	ComponentPropsWithRef<typeof DialogPrimitive.Popup>,
	"className" | "style"
> & {
	sx?: stylex.StyleXStyles;
};

export function DialogContent({ sx, ...props }: ContentProps) {
	return (
		<DialogPrimitive.Portal>
			<DialogPrimitive.Backdrop
				className={({ transitionStatus }) =>
					stylex.props(
						styles.backdrop,
						(transitionStatus === "starting" || transitionStatus === "ending") &&
							styles.backdropHidden,
					).className
				}
			/>
			<DialogPrimitive.Popup
				{...props}
				className={({ transitionStatus }) =>
					stylex.props(
						styles.content,
						(transitionStatus === "starting" || transitionStatus === "ending") &&
							styles.contentHidden,
						sx,
					).className
				}
			/>
		</DialogPrimitive.Portal>
	);
}

type DivProps = Omit<ComponentPropsWithRef<"div">, "className" | "style"> & {
	sx?: stylex.StyleXStyles;
};

export function DialogHeader({ sx, ...props }: DivProps) {
	return <div {...props} {...stylex.props(styles.header, sx)} />;
}

export function DialogBody({ sx, ...props }: DivProps) {
	return <div {...props} {...stylex.props(styles.body, sx)} />;
}

export function DialogFooter({ sx, ...props }: DivProps) {
	return <div {...props} {...stylex.props(styles.footer, sx)} />;
}

type TitleProps = Omit<
	ComponentPropsWithRef<typeof DialogPrimitive.Title>,
	"className" | "style"
> & {
	sx?: stylex.StyleXStyles;
};

export function DialogTitle({ sx, ...props }: TitleProps) {
	return <DialogPrimitive.Title {...props} {...stylex.props(styles.title, sx)} />;
}

type DescriptionProps = Omit<
	ComponentPropsWithRef<typeof DialogPrimitive.Description>,
	"className" | "style"
> & {
	sx?: stylex.StyleXStyles;
};

export function DialogDescription({ sx, ...props }: DescriptionProps) {
	return <DialogPrimitive.Description {...props} {...stylex.props(styles.description, sx)} />;
}

type CloseProps = Omit<
	ComponentPropsWithRef<typeof DialogPrimitive.Close>,
	"className" | "style"
> & {
	sx?: stylex.StyleXStyles;
};

export function DialogClose({ sx, ...props }: CloseProps) {
	return <DialogPrimitive.Close {...props} {...stylex.props(sx)} />;
}
