import {
	Button,
	Dialog,
	DialogBody,
	DialogClose,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { ChevronDown, X } from "lucide-react";
import { useState } from "react";
import { categories } from "../categories";
import { useMediaQuery } from "../hooks/use-media-query";
import { field } from "../ui-styles";
import { CategoryDrawer } from "./category-drawer";
import { LimitInput } from "./limit-input";
import { Toggle } from "./toggle";
import { color, font, size, space } from "../tokens.stylex";

const styles = stylex.create({
	content: { width: 420 },
	body: { padding: space.md },
	field: { display: "flex", flexDirection: "column", gap: space.xs },
	label: { color: color.inkSoft, fontSize: font.sizeBase },
	error: { color: color.negative, fontSize: font.sizeSm },
	toggleRow: { alignItems: "center", display: "flex", gap: space.md, justifyContent: "space-between" },
	toggleTitle: { color: color.ink, fontWeight: font.weightMedium },
	menu: { width: size.categoryMenuWidth },
});

type NewBudgetDialogProps = {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onCreate: (category: string, limit: number) => void;
};

export function NewBudgetDialog({ open, onOpenChange, onCreate }: NewBudgetDialogProps) {
	const isMobile = useMediaQuery("(max-width: 720px)");
	const [category, setCategory] = useState(categories[0].label);
	const [limit, setLimit] = useState("");
	const [alerts, setAlerts] = useState(true);
	const [submitted, setSubmitted] = useState(false);
	const missing = submitted && Number(limit) <= 0;

	return (
		<Dialog
			open={open}
			onOpenChange={(next) => {
				onOpenChange(next);
				if (!next) {
					setLimit("");
					setSubmitted(false);
				}
			}}
		>
			<DialogContent sx={styles.content}>
				<form
					onSubmit={(event) => {
						event.preventDefault();
						setSubmitted(true);
						if (Number(limit) <= 0) return;
						onCreate(category, Number(limit));
						onOpenChange(false);
						setLimit("");
						setSubmitted(false);
					}}
				>
					<DialogHeader>
						<DialogTitle>New budget</DialogTitle>
						<DialogClose render={<Button variant="ghost" size="iconSm" aria-label="Close" />}>
							<X size={14} />
						</DialogClose>
					</DialogHeader>
					<DialogBody sx={styles.body}>
						<div {...stylex.props(styles.field)}>
							<span {...stylex.props(styles.label)}>Category</span>
							{isMobile ? (
								<CategoryDrawer
									title="Category"
									trigger={
										<Button
											variant="tertiary"
											size="sm"
											type="button"
											aria-label="Category"
											sx={field.drawerTrigger}
										>
											{category}
											<ChevronDown size={16} />
										</Button>
									}
									value={category.toLowerCase()}
									onChange={(value) => {
										const next = categories.find((option) => option.label.toLowerCase() === value);
										if (next) setCategory(next.label);
									}}
								/>
							) : (
								<Select value={category} onValueChange={(value) => value && setCategory(value)}>
									<SelectTrigger aria-label="Category">
										<SelectValue />
									</SelectTrigger>
									<SelectContent sx={styles.menu}>
										{categories.map((option) => (
											<SelectItem key={option.label} value={option.label}>
												{option.label}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							)}
						</div>
						<div {...stylex.props(styles.field)}>
							<span {...stylex.props(styles.label)}>Monthly limit</span>
							<LimitInput autoFocus invalid={missing} label="Monthly limit" value={limit} onChange={setLimit} />
							{missing && <span {...stylex.props(styles.error)}>Enter a monthly limit.</span>}
						</div>
						<div {...stylex.props(styles.toggleRow)}>
							<span {...stylex.props(styles.toggleTitle)}>Alert me at 80% and 100%</span>
							<Toggle checked={alerts} label="Alert me at 80% and 100%" onChange={setAlerts} />
						</div>
					</DialogBody>
					<DialogFooter>
						<DialogClose render={<Button variant="secondary" size="sm" type="button" />}>Cancel</DialogClose>
						<Button size="sm" type="submit">
							Create budget
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
}
