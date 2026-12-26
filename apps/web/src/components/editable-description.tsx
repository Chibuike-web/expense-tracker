import { Popover, PopoverContent, PopoverTrigger } from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { useRef, useState } from "react";
import { color, font, radius, shadow, space } from "../tokens.stylex";
import { cell } from "../ui-styles";

const styles = stylex.create({
	trigger: {
		backgroundColor: { default: "transparent", ":hover": color.surface },
		borderColor: { default: "transparent", ":hover": color.lineStrong },
		cursor: "text",
		justifySelf: "stretch",
		outlineColor: color.focusOutline,
		outlineStyle: { default: "none", ":focus-visible": "solid" },
		outlineWidth: 2,
		overflow: "hidden",
		textAlign: "start",
		textOverflow: "ellipsis",
		whiteSpace: "nowrap",
	},
	empty: { color: color.inkFaint },
	popup: {
		borderColor: color.lineStrong,
		borderRadius: radius.lg,
		boxShadow: shadow.menu,
		display: "flex",
		transition: "none",
		width: "var(--anchor-width)",
	},
	input: {
		backgroundColor: "transparent",
		borderWidth: 0,
		color: color.ink,
		fieldSizing: "content",
		flex: 1,
		lineHeight: font.leadingNormal,
		maxHeight: `calc(8lh + ${space.sm})`,
		minWidth: 0,
		outlineStyle: "none",
		overscrollBehavior: "contain",
		paddingBlock: 6,
		paddingInline: 7,
		resize: "none",
		scrollbarWidth: "thin",
	},
});

type EditableDescriptionProps = {
	label: string;
	value: string;
	onSave: (value: string) => void;
	sx?: stylex.StyleXStyles;
};

export function EditableDescription({ label, value, onSave, sx }: EditableDescriptionProps) {
	const [open, setOpen] = useState(false);
	const inputRef = useRef<HTMLTextAreaElement>(null);

	function saveAndClose() {
		if (inputRef.current) onSave(inputRef.current.value.trim());
		setOpen(false);
	}

	return (
		<Popover
			open={open}
			onOpenChange={(nextOpen, { reason }) => {
				if (nextOpen || reason === "escape-key") setOpen(nextOpen);
				else saveAndClose();
			}}
		>
			<PopoverTrigger
				aria-label={label}
				sx={[cell.editable, styles.trigger, !value && styles.empty, sx]}
				title={value}
			>
				{value || "Add description"}
			</PopoverTrigger>
			<PopoverContent
				align="start"
				aria-label={label}
				initialFocus={inputRef}
				sideOffset={({ anchor }) => -anchor.height}
				sx={styles.popup}
			>
				<textarea
					{...stylex.props(styles.input)}
					aria-label={label}
					defaultValue={value}
					ref={inputRef}
					rows={1}
					onFocus={(event) => event.target.setSelectionRange(value.length, value.length)}
					onKeyDown={(event) => {
						if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
						event.preventDefault();
						saveAndClose();
					}}
				/>
			</PopoverContent>
		</Popover>
	);
}
