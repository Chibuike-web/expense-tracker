import {
	Button,
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { MoreHorizontal } from "lucide-react";
import { Fragment, type ReactNode } from "react";
import { useMediaQuery } from "../hooks/use-media-query";
import { MenuDrawer, MenuDrawerItem } from "./menu-drawer";

const styles = stylex.create({
	menu: { minWidth: 160, width: "max-content" },
});

export type RowAction = {
	label: string;
	icon: ReactNode;
	destructive?: boolean;
	onClick: () => void;
};

type RowActionsProps = { name: string; actions: RowAction[] };

export function RowActions({ name, actions }: RowActionsProps) {
	const isMobile = useMediaQuery("(max-width: 720px)");

	const trigger = (
		<Button variant="ghost" size="iconSm" type="button" aria-label={`Actions for ${name}`}>
			<MoreHorizontal size={16} />
		</Button>
	);

	if (isMobile) {
		return (
			<MenuDrawer title={name} trigger={trigger}>
				{actions.map((action) => (
					<MenuDrawerItem
						key={action.label}
						icon={action.icon}
						destructive={action.destructive}
						onClick={action.onClick}
					>
						{action.label}
					</MenuDrawerItem>
				))}
			</MenuDrawer>
		);
	}

	return (
		<DropdownMenu>
			<DropdownMenuTrigger render={trigger} />
			<DropdownMenuContent align="end" sideOffset={4} sx={styles.menu}>
				{actions.map((action, index) => (
					<Fragment key={action.label}>
						{action.destructive && index > 0 && <DropdownMenuSeparator />}
						<DropdownMenuItem
							variant={action.destructive ? "destructive" : "default"}
							onClick={action.onClick}
						>
							{action.icon}
							{action.label}
						</DropdownMenuItem>
					</Fragment>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
