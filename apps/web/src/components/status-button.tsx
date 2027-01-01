import { Button } from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { Check } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import type { RequestStatus } from "../hooks/use-request";
import { color, motion, size, space } from "../tokens.stylex";

const checkLength = 23;

const dropIn = stylex.keyframes({ from: { transform: "translateY(-100%)" } });
const fadeIn = stylex.keyframes({ from: { opacity: 0 } });
const turn = stylex.keyframes({ to: { transform: "rotate(360deg)" } });
const drawCheck = stylex.keyframes({ from: { strokeDashoffset: -checkLength } });

const styles = stylex.create({
	button: {
		alignItems: "stretch",
		display: "grid",
		gridTemplateColumns: "1fr",
		gridTemplateRows: "minmax(0, 1fr)",
		height: size.controlLg,
		overflow: "hidden",
		paddingBlock: 0,
		paddingInline: 0,
	},
	working: { cursor: "default", opacity: 0.6 },
	label: {
		display: "grid",
		gridArea: "1 / 1",
		gridTemplateColumns: "0fr",
		justifyContent: "center",
		transform: "translateY(calc(100% + 2px))",
		transition: {
			default: `transform ${motion.drawerDuration} ${motion.drawerEase}, grid-template-columns ${motion.drawerDuration} ${motion.drawerEase} ${motion.drawerDuration}`,
			"@media (prefers-reduced-motion: reduce)": "none",
		},
	},
	shown: {
		gridTemplateColumns: "1fr",
		transform: "none",
		transition: {
			default: `grid-template-columns ${motion.drawerDuration} ${motion.drawerEase}`,
			"@media (prefers-reduced-motion: reduce)": "none",
		},
	},
	keepsWidth: { gridTemplateColumns: "1fr" },
	content: {
		alignItems: "center",
		display: "flex",
		gap: 6,
		justifyContent: "center",
		justifySelf: "center",
		minWidth: 0,
		paddingInline: space.md,
	},
	dropIn: {
		animationDuration: motion.drawerDuration,
		animationName: { default: dropIn, "@media (prefers-reduced-motion: reduce)": fadeIn },
		animationTimingFunction: motion.drawerEase,
	},
	pie: {
		animationDuration: "1.1s",
		animationIterationCount: "infinite",
		animationName: turn,
		animationTimingFunction: "linear",
		flexShrink: 0,
	},
	done: { backgroundColor: color.positiveFill, color: color.onAccent },
	check: {
		animationDelay: "250ms",
		animationDuration: "350ms",
		animationFillMode: "backwards",
		animationName: { default: drawCheck, "@media (prefers-reduced-motion: reduce)": "none" },
		animationTimingFunction: "ease-out",
		strokeDasharray: checkLength,
	},
	announcement: {
		clipPath: "inset(50%)",
		height: 1,
		overflow: "hidden",
		position: "absolute",
		whiteSpace: "nowrap",
		width: 1,
	},
});

type StatusButtonProps = Omit<ComponentProps<typeof Button>, "size"> & {
	status: RequestStatus;
	working: string;
	done: string;
};

export function StatusButton({ status, working, done, children, sx, ...props }: StatusButtonProps) {
	return (
		<>
			<Button {...props} size="sm" sx={[styles.button, status === "working" && styles.working, sx]}>
				<Label
					shown={status === "idle" || status === "returning"}
					dropsIn={status === "returning"}
					sx={styles.keepsWidth}
				>
					{children}
				</Label>
				<Label shown={status === "working"} dropsIn>
					<svg {...stylex.props(styles.pie)} aria-hidden="true" height={16} viewBox="0 0 24 24" width={16}>
						<circle cx={12} cy={12} fill="none" r={10} stroke="currentColor" strokeWidth={2} />
						<path d="M12 6a6 6 0 0 1 0 12Z" fill="currentColor" />
					</svg>
					{working}
				</Label>
				<Label shown={status === "done"} dropsIn sx={styles.done}>
					<Check size={16} {...stylex.props(status === "done" && styles.check)} />
					{done}
				</Label>
			</Button>
			<span {...stylex.props(styles.announcement)} role="status">
				{status === "done" && done}
			</span>
		</>
	);
}

type LabelProps = {
	shown: boolean;
	dropsIn: boolean;
	children: ReactNode;
	sx?: stylex.StyleXStyles;
};

function Label({ shown, dropsIn, children, sx }: LabelProps) {
	return (
		<span
			{...stylex.props(styles.label, shown && styles.shown, shown && dropsIn && styles.dropIn, sx)}
			aria-hidden={!shown}
		>
			<span {...stylex.props(styles.content)}>{children}</span>
		</span>
	);
}
