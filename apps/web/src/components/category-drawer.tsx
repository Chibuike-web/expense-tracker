import {
	Button,
	Drawer,
	DrawerClose,
	DrawerPopup,
	DrawerTitle,
	DrawerTrigger,
} from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { Check, ListFilter, X } from "lucide-react";
import { type ReactElement, useState } from "react";
import { categories } from "../categories";
import { radius, size, space } from "../tokens.stylex";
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
	row: {
		gap: space.xs,
		justifyContent: "flex-start",
		paddingInline: space.insetMd,
		width: "100%",
	},
	icon: {
		alignItems: "center",
		display: "inline-flex",
		flex: `0 0 ${size.iconSm}`,
		height: size.iconSm,
		justifyContent: "center",
	},
	dot: { borderRadius: radius.full, flex: "0 0 8px", height: 8, width: 8 },
	check: { marginLeft: "auto" },
});

type CategoryDrawerProps = {
	title: string;
	trigger: ReactElement;
	value: string;
	onChange: (category: string) => void;
	showAll?: boolean;
};

export function CategoryDrawer({ title, trigger, value, onChange, showAll }: CategoryDrawerProps) {
	const [open, setOpen] = useState(false);

	function choose(category: string) {
		onChange(category);
		setOpen(false);
	}

	return (
		<Drawer open={open} onOpenChange={setOpen}>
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
				<div {...stylex.props(styles.list)}>
					{showAll && (
						<Button
							variant="ghost"
							size="sm"
							sx={styles.row}
							aria-pressed={value === ""}
							onClick={() => choose("")}
						>
							<span {...stylex.props(styles.icon)}>
								<ListFilter size={16} />
							</span>
							All categories
							{value === "" && <Check {...stylex.props(styles.check)} size={16} />}
						</Button>
					)}
					{categories.map((option) => {
						const category = option.label.toLowerCase();

						return (
							<Button
								key={category}
								variant="ghost"
								size="sm"
								sx={styles.row}
								aria-pressed={value === category}
								onClick={() => choose(category)}
							>
								<span {...stylex.props(styles.icon)}>
									<span {...stylex.props(styles.dot, option.dot)} />
								</span>
								{option.label}
								{value === category && <Check {...stylex.props(styles.check)} size={16} />}
							</Button>
						);
					})}
				</div>
			</DrawerPopup>
		</Drawer>
	);
}
