import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import * as stylex from "@stylexjs/stylex";
import type { ComponentPropsWithRef } from "react";
import {
	color,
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
		opacity: "calc(1 - var(--drawer-swipe-progress, 0))",
		position: "fixed",
		transitionDuration: motion.drawerDuration,
		transitionProperty: "opacity",
		transitionTimingFunction: motion.drawerEase,
		zIndex: layer.backdrop,
	},
	backdropHidden: { opacity: 0 },
	viewport: {
		alignItems: "flex-end",
		display: "flex",
		inset: 0,
		justifyContent: "center",
		paddingBlockEnd: "var(--drawer-keyboard-inset, 0px)",
		position: "fixed",
		zIndex: layer.modal,
	},
	popup: {
		backgroundColor: color.surfaceRaised,
		borderColor: color.line,
		borderStartEndRadius: radius.xxxl,
		borderStartStartRadius: radius.xxxl,
		borderStyle: "solid",
		borderWidth: 0,
		borderBlockStartWidth: 1,
		boxShadow: shadow.window,
		color: color.ink,
		maxHeight: "100%",
		overflowY: "auto",
		paddingBlockEnd: `max(${space.md}, env(safe-area-inset-bottom))`,
		overscrollBehavior: "contain",
		transform: "translateY(var(--drawer-swipe-movement-y, 0px))",
		transitionDuration: motion.drawerDuration,
		transitionProperty: "transform, opacity",
		transitionTimingFunction: motion.drawerEase,
		width: "100%",
		":focus": { outlineStyle: "none" },
	},
	popupHidden: {
		opacity: { default: null, "@media (prefers-reduced-motion: reduce)": 0 },
		transform: {
			default: "translateY(100%)",
			"@media (prefers-reduced-motion: reduce)": "none",
		},
	},
	handle: {
		cursor: { default: "grab", ":active": "grabbing" },
		display: "flex",
		justifyContent: "center",
		paddingBlockEnd: space.xxs,
		paddingBlockStart: space.xs,
		touchAction: "none",
	},
	handleBar: {
		backgroundColor: color.lineStrong,
		borderRadius: radius.full,
		height: 4,
		width: 36,
	},
	swipeRelease: { transitionDuration: "calc(var(--drawer-swipe-strength, 1) * 400ms)" },
	swiping: { transitionDuration: "0ms", userSelect: "none" },
});

export const Drawer = BaseDrawer.Root;

type TriggerProps = Omit<ComponentPropsWithRef<typeof BaseDrawer.Trigger>, "className" | "style"> & {
	sx?: stylex.StyleXStyles;
};

export function DrawerTrigger({ sx, ...props }: TriggerProps) {
	return <BaseDrawer.Trigger {...props} {...stylex.props(sx)} />;
}

type PopupProps = Omit<ComponentPropsWithRef<typeof BaseDrawer.Popup>, "className" | "style"> & {
	sx?: stylex.StyleXStyles;
};

export function DrawerPopup({ children, sx, ...props }: PopupProps) {
	return (
		<BaseDrawer.VirtualKeyboardProvider>
			<BaseDrawer.Portal>
				<BaseDrawer.Backdrop
					className={({ transitionStatus }) =>
						stylex.props(
							styles.backdrop,
							(transitionStatus === "starting" || transitionStatus === "ending") &&
								styles.backdropHidden,
						).className
					}
				/>
				<BaseDrawer.Viewport {...stylex.props(styles.viewport)}>
					<BaseDrawer.Popup
						{...props}
						className={({ transitionStatus, swiping }) =>
							stylex.props(
								styles.popup,
								(transitionStatus === "starting" || transitionStatus === "ending") &&
									styles.popupHidden,
								transitionStatus === "ending" && styles.swipeRelease,
								swiping && styles.swiping,
								sx,
							).className
						}
					>
						<div {...stylex.props(styles.handle)} aria-hidden>
							<div {...stylex.props(styles.handleBar)} />
						</div>
						<BaseDrawer.Content>{children}</BaseDrawer.Content>
					</BaseDrawer.Popup>
				</BaseDrawer.Viewport>
			</BaseDrawer.Portal>
		</BaseDrawer.VirtualKeyboardProvider>
	);
}

type TitleProps = Omit<ComponentPropsWithRef<typeof BaseDrawer.Title>, "className" | "style"> & {
	sx?: stylex.StyleXStyles;
};

export function DrawerTitle({ sx, ...props }: TitleProps) {
	return <BaseDrawer.Title {...props} {...stylex.props(sx)} />;
}

type CloseProps = Omit<ComponentPropsWithRef<typeof BaseDrawer.Close>, "className" | "style"> & {
	sx?: stylex.StyleXStyles;
};

export function DrawerClose({ sx, ...props }: CloseProps) {
	return <BaseDrawer.Close {...props} {...stylex.props(sx)} />;
}
