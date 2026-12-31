import * as stylex from "@stylexjs/stylex";
import { Search } from "lucide-react";
import { color, font, motion, radius, shadow, size, space } from "../tokens.stylex";

const hasText = ":has(input:not(:placeholder-shown))";

const styles = stylex.create({
	search: {
		alignItems: "center",
		backgroundColor: color.surfaceMuted,
		borderColor: { default: color.line, ":focus-within": color.accentBorder },
		borderRadius: radius.full,
		borderStyle: "solid",
		borderWidth: 1,
		boxShadow: { default: "none", ":focus-within": shadow.focusRing },
		color: color.inkSoft,
		cursor: "pointer",
		display: "flex",
		flexBasis: { default: size.controlLg, ":focus-within": 120, [hasText]: 120 },
		flexGrow: 1,
		gap: space.xs,
		height: size.controlLg,
		marginInlineStart: { default: 0, "@media (max-width: 720px)": "auto" },
		maxWidth: {
			default: size.controlLg,
			":focus-within": { default: 240, "@media (max-width: 720px)": "100%" },
			[hasText]: { default: 240, "@media (max-width: 720px)": "100%" },
		},
		overflow: "hidden",
		paddingInline: 9,
		transition: {
			default: `max-width ${motion.reveal}`,
			"@media (prefers-reduced-motion: reduce)": "none",
		},
		// Closing waits for a click to finish, or the filters slide away from under the pointer.
		transitionDelay: { default: "150ms", ":focus-within": "0ms" },
	},
	icon: { flexShrink: 0 },
	input: {
		backgroundColor: "transparent",
		borderWidth: 0,
		color: color.ink,
		cursor: "inherit",
		flex: 1,
		fontFamily: "inherit",
		fontSize: font.sizeBase,
		minWidth: 0,
		outlineStyle: "none",
		padding: 0,
		"::placeholder": { color: color.inkFaint },
	},
});

type ExpandingSearchProps = {
	label: string;
	value: string;
	onChange: (value: string) => void;
};

export function ExpandingSearch({ label, value, onChange }: ExpandingSearchProps) {
	return (
		<label {...stylex.props(styles.search)}>
			<Search {...stylex.props(styles.icon)} size={16} />
			<input
				{...stylex.props(styles.input)}
				aria-label={label}
				placeholder={label}
				value={value}
				onChange={(event) => onChange(event.target.value)}
			/>
		</label>
	);
}
