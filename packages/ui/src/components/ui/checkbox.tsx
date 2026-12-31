import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import * as stylex from "@stylexjs/stylex";
import { Check, Minus } from "lucide-react";
import type { ComponentPropsWithRef } from "react";
import { color } from "../../../../../apps/web/src/tokens.stylex";

const drawCheck = stylex.keyframes({
	from: { animationTimingFunction: "ease-out", clipPath: "inset(0 85% 0 0)" },
	"30%, 42%": {
		animationTimingFunction: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
		clipPath: "inset(0 63% 0 0)",
	},
	to: { clipPath: "inset(0)" },
});

const styles = stylex.create({
	box: {
		alignItems: "center",
		backgroundColor: color.surface,
		borderColor: { default: color.lineStrong, ":hover": color.inkFaint },
		borderRadius: 5,
		borderStyle: "solid",
		borderWidth: 1,
		color: color.onAccent,
		cursor: "pointer",
		display: "inline-flex",
		flexShrink: 0,
		height: 16,
		justifyContent: "center",
		outlineColor: color.focusOutline,
		outlineOffset: 2,
		outlineStyle: { default: "none", ":focus-visible": "solid" },
		outlineWidth: 2,
		position: "relative",
		width: 16,
		"::after": { content: "''", inset: -10, position: "absolute" },
	},
	filled: { backgroundColor: color.accent, borderColor: color.accent },
	indicator: { display: "inline-flex" },
	tick: { animationDuration: "200ms", animationName: drawCheck },
});

type CheckboxProps = Omit<
	ComponentPropsWithRef<typeof BaseCheckbox.Root>,
	"children" | "className" | "style"
> & {
	sx?: stylex.StyleXStyles;
};

export function Checkbox({ indeterminate = false, sx, ...props }: CheckboxProps) {
	return (
		<BaseCheckbox.Root
			{...props}
			className={({ checked }) =>
				stylex.props(styles.box, (checked || indeterminate) && styles.filled, sx).className
			}
			indeterminate={indeterminate}
		>
			<BaseCheckbox.Indicator {...stylex.props(styles.indicator, !indeterminate && styles.tick)}>
				{indeterminate ? <Minus size={12} strokeWidth={3} /> : <Check size={12} strokeWidth={3} />}
			</BaseCheckbox.Indicator>
		</BaseCheckbox.Root>
	);
}
