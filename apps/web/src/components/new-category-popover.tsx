import {
	Button,
	Popover,
	PopoverClose,
	PopoverContent,
	PopoverTitle,
	PopoverTrigger,
} from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { X } from "lucide-react";
import { type ReactElement, useRef } from "react";
import { size } from "../tokens.stylex";
import { sheet } from "../ui-styles";
import { NewCategoryForm } from "./new-category-form";

const styles = stylex.create({
	content: { width: size.categoryPopoverWidth },
});

type NewCategoryPopoverProps = {
	trigger: ReactElement;
	open: boolean;
	onOpenChange: (open: boolean) => void;
};

export function NewCategoryPopover({ trigger, open, onOpenChange }: NewCategoryPopoverProps) {
	const nameRef = useRef<HTMLInputElement>(null);

	return (
		<Popover open={open} onOpenChange={onOpenChange}>
			<PopoverTrigger render={trigger} />
			<PopoverContent side="bottom" align="start" initialFocus={nameRef} sx={styles.content}>
				<div {...stylex.props(sheet.header, sheet.headerDivider)}>
					<PopoverTitle sx={sheet.title}>New category</PopoverTitle>
					<PopoverClose
						render={<Button variant="ghost" size="iconSm" sx={[sheet.iconButton, sheet.iconEnd]} />}
						aria-label="Close"
					>
						<X size={14} />
					</PopoverClose>
				</div>
				<NewCategoryForm nameRef={nameRef} onCancel={() => onOpenChange(false)} />
			</PopoverContent>
		</Popover>
	);
}
