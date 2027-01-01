import { Button, Input, Label } from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { type RefObject, useId } from "react";
import { color, font, radius, space } from "../tokens.stylex";
import { useRequest } from "../hooks/use-request";
import { field } from "../ui-styles";
import { FormFields } from "./form-fields";
import { StatusButton } from "./status-button";

const styles = stylex.create({
	form: {
		display: "flex",
		flexDirection: "column",
		gap: space.md,
		padding: space.sm,
	},
	group: { display: "flex", flexDirection: "column", gap: space.xs },
	label: { fontSize: font.sizeBase },
	input: { borderRadius: radius.full, paddingInline: space.md },
	swatches: { display: "flex", gap: space.xs },
	swatch: {
		appearance: "none",
		backgroundColor: "currentColor",
		borderRadius: radius.full,
		borderWidth: 0,
		cursor: "pointer",
		height: 20,
		margin: 0,
		outlineColor: {
			default: "transparent",
			":checked": "currentColor",
			":focus-visible": color.focusOutline,
		},
		outlineOffset: 2,
		outlineStyle: "solid",
		outlineWidth: 2,
		width: 20,
	},
	purple: { color: color.tagPurple },
	green: { color: color.tagGreen },
	amber: { color: color.tagAmber },
	blue: { color: color.tagBlue },
	pink: { color: color.tagPink },
	footer: {
		display: "flex",
		gap: space.xs,
		justifyContent: "flex-end",
		paddingBlockStart: space.xxs,
	},
});

const swatches = [
	{ label: "Purple", sx: styles.purple },
	{ label: "Green", sx: styles.green },
	{ label: "Amber", sx: styles.amber },
	{ label: "Blue", sx: styles.blue },
	{ label: "Pink", sx: styles.pink },
];

type NewCategoryFormProps = {
	nameRef: RefObject<HTMLInputElement | null>;
	onClose: () => void;
};

export function NewCategoryForm({ nameRef, onClose }: NewCategoryFormProps) {
	const id = useId();
	const { status, send } = useRequest({ onDone: onClose });

	return (
		<form
			{...stylex.props(styles.form)}
			onSubmit={(event) => {
				event.preventDefault();
				if (nameRef.current?.value.trim()) send();
				else nameRef.current?.focus();
			}}
		>
			<FormFields disabled={status === "working"}>
				<div {...stylex.props(styles.group)}>
					<Label htmlFor={`${id}-name`}>Name</Label>
					<Input
						sx={styles.input}
						ref={nameRef}
						id={`${id}-name`}
						placeholder="Eg. Subscription"
						autoComplete="off"
					/>
				</div>

				<div {...stylex.props(styles.group)}>
					<span {...stylex.props(field.label, styles.label)} id={`${id}-colour`}>
						Colour
					</span>
					<div {...stylex.props(styles.swatches)} role="radiogroup" aria-labelledby={`${id}-colour`}>
						{swatches.map((swatch, index) => (
							<input
								key={swatch.label}
								{...stylex.props(styles.swatch, swatch.sx)}
								type="radio"
								name={`${id}-colour`}
								value={swatch.label.toLowerCase()}
								aria-label={swatch.label}
								defaultChecked={index === 0}
							/>
						))}
					</div>
				</div>
			</FormFields>

			<div {...stylex.props(styles.footer)}>
				<Button variant="secondary" size="sm" type="button" disabled={status !== "idle"} onClick={onClose}>
					Cancel
				</Button>
				<StatusButton done="Created" status={status} type="submit" working="Creating…">
					Create
				</StatusButton>
			</div>
		</form>
	);
}
