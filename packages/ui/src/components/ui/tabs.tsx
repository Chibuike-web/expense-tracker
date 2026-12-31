import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";
import {
	color,
	font,
	motion,
	radius,
	shadow,
	size,
	space,
} from "../../../../../apps/web/src/tokens.stylex";

const styles = stylex.create({
	root: { display: "contents" },
	list: {
		backgroundColor: color.surfaceMuted,
		borderRadius: radius.full,
		display: "grid",
		gap: space.xxxs,
		gridAutoFlow: "column",
		isolation: "isolate",
		padding: space.xxxs,
		position: "relative",
		width: "max-content",
	},
	fillOnMobile: {
		gridAutoColumns: { default: "auto", "@media (max-width: 720px)": "1fr" },
		width: { default: "max-content", "@media (max-width: 720px)": "100%" },
	},
	tab: {
		alignItems: "center",
		backgroundColor: "transparent",
		borderRadius: radius.full,
		borderWidth: 0,
		color: color.inkSoft,
		cursor: "pointer",
		display: "inline-flex",
		fontFamily: "inherit",
		fontSize: font.sizeBase,
		fontWeight: font.weightMedium,
		gap: 6,
		height: size.controlMd,
		justifyContent: "center",
		paddingInline: space.sm,
		whiteSpace: "nowrap",
	},
	tabActive: { color: color.ink },
	pill: {
		backgroundColor: color.surfaceSelected,
		borderRadius: radius.full,
		boxShadow: shadow.tab,
		height: "var(--active-tab-height)",
		left: 0,
		position: "absolute",
		top: 0,
		transform: "translate(var(--active-tab-left), var(--active-tab-top))",
		transition: {
			default: `transform 250ms ${motion.drawerEase}, width 250ms ${motion.drawerEase}`,
			"@media (prefers-reduced-motion: reduce)": "none",
		},
		width: "var(--active-tab-width)",
		zIndex: -1,
	},
});

type TabsProps<Value extends string> = {
	"aria-label": string;
	children: ReactNode;
	fillOnMobile?: boolean;
	value: Value;
	onValueChange: (value: Value) => void;
};

export function Tabs<Value extends string>({
	"aria-label": label,
	children,
	fillOnMobile = false,
	value,
	onValueChange,
}: TabsProps<Value>) {
	return (
		<BaseTabs.Root {...stylex.props(styles.root)} value={value} onValueChange={onValueChange}>
			<BaseTabs.List
				{...stylex.props(styles.list, fillOnMobile && styles.fillOnMobile)}
				aria-label={label}
			>
				{children}
				<BaseTabs.Indicator {...stylex.props(styles.pill)} />
			</BaseTabs.List>
		</BaseTabs.Root>
	);
}

export function Tab({ children, value }: { children: ReactNode; value: string }) {
	return (
		<BaseTabs.Tab
			className={({ active }) => stylex.props(styles.tab, active && styles.tabActive).className}
			value={value}
		>
			{children}
		</BaseTabs.Tab>
	);
}
