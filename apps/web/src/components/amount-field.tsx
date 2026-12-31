import { Button } from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { type RefObject, useState } from "react";
import { color, font, size, space } from "../tokens.stylex";

const styles = stylex.create({
	field: {
		alignItems: "baseline",
		color: color.ink,
		cursor: "text",
		display: "flex",
		fontSize: font.sizeDisplay,
		fontVariantNumeric: "tabular-nums",
		fontWeight: font.weightSemibold,
		gap: space.xxxs,
		lineHeight: font.leadingTight,
	},
	empty: { color: color.inkFaint },
	input: {
		backgroundColor: "transparent",
		borderWidth: 0,
		color: color.ink,
		flex: 1,
		font: "inherit",
		minWidth: 0,
		outlineStyle: "none",
		padding: 0,
		"::placeholder": { color: color.inkFaint },
	},
	presets: { display: "flex", flexWrap: "wrap", gap: space.xs, marginBlockStart: space.sm },
	preset: {
		backgroundColor: {
			default: color.iconChip,
			":hover": { default: null, "@media (hover: hover)": color.iconChipHover },
			":active": color.iconChipHover,
		},
		color: color.inkSoft,
		fontVariantNumeric: "tabular-nums",
		minHeight: { default: size.controlMd, "@media (max-width: 720px)": size.controlLg },
		paddingInline: space.sm,
	},
	presetChosen: { backgroundColor: color.buttonSecondaryHover, color: color.ink },
});

const presets = [5000, 10000, 25000];

export function AmountField({ inputRef }: { inputRef: RefObject<HTMLInputElement | null> }) {
	const [value, setValue] = useState("");
	const amount = Number(value.replaceAll(",", ""));

	return (
		<>
			<label {...stylex.props(styles.field, value === "" && styles.empty)}>
				₦
				<input
					{...stylex.props(styles.input)}
					ref={inputRef}
					aria-label="Amount"
					autoComplete="off"
					inputMode="decimal"
					placeholder="0"
					value={value}
					onChange={(event) => setValue(event.target.value)}
				/>
			</label>
			<div {...stylex.props(styles.presets)} role="group" aria-label="Quick amounts">
				{presets.map((preset) => (
					<Button
						key={preset}
						variant="ghost"
						size="sm"
						sx={[styles.preset, amount === preset && styles.presetChosen]}
						type="button"
						aria-pressed={amount === preset}
						onClick={() => setValue(amount === preset ? "" : preset.toLocaleString("en-NG"))}
					>
						₦{preset.toLocaleString("en-NG")}
					</Button>
				))}
			</div>
		</>
	);
}
