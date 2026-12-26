import {
	Button,
	Drawer,
	DrawerClose,
	DrawerPopup,
	DrawerTitle,
	DrawerTrigger,
} from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { Check, X } from "lucide-react";
import type { ReactElement, ReactNode } from "react";
import { color, size, space } from "../tokens.stylex";
import { sheet } from "../ui-styles";

const styles = stylex.create({
	list: {
		display: "flex",
		flexDirection: "column",
		gap: 2,
		paddingBlockEnd: space.sm,
		paddingBlockStart: space.xxs,
		paddingInline: space.sm,
	},
	item: {
		gap: space.xs,
		justifyContent: "flex-start",
		paddingInline: space.insetMd,
		width: "100%",
	},
	destructive: { color: color.negative },
	icon: {
		alignItems: "center",
		display: "inline-flex",
		flex: `0 0 ${size.iconSm}`,
		height: size.iconSm,
		justifyContent: "center",
	},
	trailing: { color: color.inkSoft, display: "inline-flex", marginLeft: "auto" },
});

type MenuDrawerProps = {
	title: string;
	trigger: ReactElement;
	open?: boolean;
	onOpenChange?: (open: boolean) => void;
	children: ReactNode;
};

export function MenuDrawer({ title, trigger, open, onOpenChange, children }: MenuDrawerProps) {
	return (
		<Drawer open={open} onOpenChange={onOpenChange}>
			<DrawerTrigger render={trigger} />
			<DrawerPopup>
				<div {...stylex.props(sheet.header, sheet.drawerHeader)}>
					<DrawerTitle sx={sheet.title}>{title}</DrawerTitle>
					<DrawerClose
						render={<Button variant="ghost" size="iconSm" sx={[sheet.iconButton, sheet.iconEnd]} />}
						aria-label="Close"
					>
						<X size={14} />
					</DrawerClose>
				</div>
				<div {...stylex.props(styles.list)}>{children}</div>
			</DrawerPopup>
		</Drawer>
	);
}

type MenuDrawerItemProps = {
	icon?: ReactNode;
	trailing?: ReactNode;
	selected?: boolean;
	destructive?: boolean;
	disabled?: boolean;
	keepOpen?: boolean;
	onClick: () => void;
	children: ReactNode;
};

export function MenuDrawerItem({
	icon,
	trailing,
	selected,
	destructive,
	disabled,
	keepOpen,
	onClick,
	children,
}: MenuDrawerItemProps) {
	const item = (
		<Button
			variant="ghost"
			size="sm"
			type="button"
			sx={[styles.item, destructive && styles.destructive]}
			aria-pressed={selected}
			disabled={disabled}
			onClick={onClick}
		>
			{icon && <span {...stylex.props(styles.icon)}>{icon}</span>}
			{children}
			{trailing && <span {...stylex.props(styles.trailing)}>{trailing}</span>}
			{selected && (
				<span {...stylex.props(styles.trailing)}>
					<Check size={16} />
				</span>
			)}
		</Button>
	);

	if (keepOpen) return item;
	return <DrawerClose render={item} disabled={disabled} />;
}
