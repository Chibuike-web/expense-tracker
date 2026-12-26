import { Button, Drawer, DrawerClose, DrawerPopup, DrawerTitle, useToast } from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { X } from "lucide-react";
import { color, font, radius, shadow, space } from "../tokens.stylex";
import { sheet } from "../ui-styles";

const styles = stylex.create({
	popup: { maxWidth: 560 },
	form: {
		display: "flex",
		flexDirection: "column",
		gap: space.md,
		paddingBlockStart: space.xs,
		paddingInline: space.md,
	},
	input: {
		backgroundColor: color.surface,
		borderColor: { default: color.lineStrong, ":focus": color.accentBorder },
		borderRadius: radius.lg,
		borderStyle: "solid",
		borderWidth: 1,
		boxShadow: { default: "none", ":focus": shadow.focusRing },
		color: color.ink,
		fieldSizing: "content",
		// iOS zooms the page when a focused field is smaller than 16px.
		fontSize: font.sizeLg,
		lineHeight: font.leadingNormal,
		maxHeight: `calc(8lh + ${space.lg})`,
		outlineStyle: "none",
		paddingBlock: 10,
		paddingInline: space.sm,
		resize: "none",
	},
});

type DescriptionDrawerProps = {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	value: string;
	onSave: (value: string) => void;
};

export function DescriptionDrawer({ open, onOpenChange, value, onSave }: DescriptionDrawerProps) {
	const toast = useToast();

	return (
		<Drawer open={open} onOpenChange={onOpenChange}>
			<DrawerPopup sx={styles.popup}>
				<div {...stylex.props(sheet.header, sheet.drawerHeader)}>
					<DrawerTitle sx={sheet.title}>Description</DrawerTitle>
					<DrawerClose
						render={<Button variant="ghost" size="iconSm" sx={[sheet.iconButton, sheet.iconEnd]} />}
						aria-label="Close"
					>
						<X size={14} />
					</DrawerClose>
				</div>
				<form
					{...stylex.props(styles.form)}
					onSubmit={(event) => {
						event.preventDefault();
						const description = new FormData(event.currentTarget).get("description");
						onSave(String(description).trim());
						onOpenChange(false);
						toast.add({ title: "Description saved" });
					}}
				>
					<textarea
						{...stylex.props(styles.input)}
						aria-label="Description"
						defaultValue={value}
						name="description"
						placeholder="Add description..."
						rows={1}
					/>
					<Button size="sm" type="submit">
						Save
					</Button>
				</form>
			</DrawerPopup>
		</Drawer>
	);
}
