import { Button, Drawer, DrawerClose, DrawerPopup, DrawerTitle } from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { X } from "lucide-react";
import { useRequest } from "../hooks/use-request";
import { color, font, radius, shadow, space } from "../tokens.stylex";
import { sheet } from "../ui-styles";
import { FormFields } from "./form-fields";
import { StatusButton } from "./status-button";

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
		backgroundColor: "transparent",
		borderColor: { default: color.line, ":focus": color.accentBorder },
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
				<DescriptionForm value={value} onSave={onSave} onClose={() => onOpenChange(false)} />
			</DrawerPopup>
		</Drawer>
	);
}

type DescriptionFormProps = {
	value: string;
	onSave: (value: string) => void;
	onClose: () => void;
};

function DescriptionForm({ value, onSave, onClose }: DescriptionFormProps) {
	const { status, send } = useRequest({ onDone: onClose });

	return (
		<form
			{...stylex.props(styles.form)}
			onSubmit={(event) => {
				event.preventDefault();
				const description = new FormData(event.currentTarget).get("description");
				send(() => onSave(String(description).trim()));
			}}
		>
			<FormFields disabled={status === "working"}>
				<textarea
					{...stylex.props(styles.input)}
					aria-label="Description"
					defaultValue={value}
					name="description"
					placeholder="Add description..."
					rows={1}
				/>
			</FormFields>
			<StatusButton done="Saved" status={status} type="submit" working="Saving…">
				Save
			</StatusButton>
		</form>
	);
}
