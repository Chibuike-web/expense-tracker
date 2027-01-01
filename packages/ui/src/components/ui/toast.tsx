import { Toast } from "@base-ui/react/toast";
import * as stylex from "@stylexjs/stylex";
import { Check, X } from "lucide-react";
import type { ReactNode } from "react";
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
	viewport: {
		bottom: {
			default: space.xl,
			"@media (max-width: 720px)": `calc(${space.md} + env(safe-area-inset-bottom))`,
		},
		display: "flex",
		flexDirection: "column",
		gap: space.xs,
		insetInlineEnd: { default: space.xl, "@media (max-width: 720px)": space.md },
		insetInlineStart: { default: "auto", "@media (max-width: 720px)": space.md },
		position: "fixed",
		width: { default: 300, "@media (max-width: 720px)": "auto" },
		zIndex: layer.tooltip,
	},
	viewportAboveNav: {
		bottom: {
			default: space.xl,
			"@media (max-width: 720px)": "calc(84px + env(safe-area-inset-bottom))",
		},
	},
	toast: {
		alignItems: "flex-start",
		backgroundColor: color.surfaceRaised,
		borderColor: color.line,
		borderRadius: radius.md,
		borderStyle: "solid",
		borderWidth: 1,
		boxShadow: shadow.raised,
		display: "flex",
		gap: space.xs,
		padding: space.insetSm,
		paddingInlineEnd: space.insetMd,
		transform: "translate(var(--toast-swipe-movement-x), var(--toast-swipe-movement-y))",
		transition: `opacity ${motion.reveal}, transform ${motion.reveal}`,
	},
	entering: { opacity: 0, transform: "translateY(8px)" },
	leaving: { opacity: 0 },
	swiping: { transition: "none" },
	icon: {
		alignItems: "center",
		backgroundColor: color.positiveFill,
		borderRadius: radius.full,
		color: color.onAccent,
		display: "inline-flex",
		flexShrink: 0,
		height: 14,
		justifyContent: "center",
		marginTop: 3,
		width: 14,
	},
	iconError: { backgroundColor: color.negativeFill },
	text: { display: "flex", flexDirection: "column", minWidth: 0 },
	title: {
		color: color.ink,
		fontSize: font.sizeBase,
		fontWeight: font.weightMedium,
		lineHeight: font.lineLg,
		margin: 0,
	},
	description: {
		color: color.inkFaint,
		fontSize: font.sizeSm,
		lineHeight: font.lineSm,
		margin: 0,
	},
});

export const useToast = Toast.useToastManager;

type ToastProviderProps = {
	aboveBottomNav: boolean;
	children: ReactNode;
};

export function ToastProvider({ aboveBottomNav, children }: ToastProviderProps) {
	return (
		<Toast.Provider>
			{children}
			<Toast.Portal>
				<Toast.Viewport
					{...stylex.props(styles.viewport, aboveBottomNav && styles.viewportAboveNav)}
				>
					<ToastList />
				</Toast.Viewport>
			</Toast.Portal>
		</Toast.Provider>
	);
}

function ToastList() {
	const { toasts } = useToast();

	return toasts.map((toast) => (
		<Toast.Root
			key={toast.id}
			toast={toast}
			className={({ transitionStatus, swiping }) =>
				stylex.props(
					styles.toast,
					transitionStatus === "starting" && styles.entering,
					transitionStatus === "ending" && styles.leaving,
					swiping && styles.swiping,
				).className
			}
		>
			<span {...stylex.props(styles.icon, toast.type === "error" && styles.iconError)}>
				{toast.type === "error" ? <X size={9} strokeWidth={3} /> : <Check size={9} strokeWidth={3} />}
			</span>
			<div {...stylex.props(styles.text)}>
				<Toast.Title {...stylex.props(styles.title)} />
				<Toast.Description {...stylex.props(styles.description)} />
			</div>
		</Toast.Root>
	));
}
