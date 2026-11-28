import { Autocomplete as BaseAutocomplete } from "@base-ui/react/autocomplete";
import * as stylex from "@stylexjs/stylex";
import type { ComponentPropsWithRef } from "react";
import { color, font } from "../../../../../apps/web/src/tokens.stylex";

const styles = stylex.create({
	input: {
		backgroundColor: "transparent",
		borderWidth: 0,
		color: color.ink,
		fontFamily: "inherit",
		fontSize: font.sizeBase,
		minWidth: 0,
		outlineStyle: "none",
		padding: 0,
		"::placeholder": { color: color.inkFaint },
	},
	groupLabel: { color: color.inkFaint, fontSize: font.sizeBase },
	item: {
		backgroundColor: "transparent",
		color: color.ink,
		cursor: "pointer",
		outlineStyle: "none",
		userSelect: "none",
	},
	itemHighlighted: { backgroundColor: color.surfaceMuted },
});

export const Autocomplete = BaseAutocomplete.Root;
export const AutocompleteClear = BaseAutocomplete.Clear;
export const AutocompleteCollection = BaseAutocomplete.Collection;
export const AutocompleteEmpty = BaseAutocomplete.Empty;

type InputProps = Omit<ComponentPropsWithRef<typeof BaseAutocomplete.Input>, "className" | "style"> & {
	sx?: stylex.StyleXStyles;
};

export function AutocompleteInput({ sx, ...props }: InputProps) {
	return <BaseAutocomplete.Input {...props} {...stylex.props(styles.input, sx)} />;
}

type ListProps = Omit<ComponentPropsWithRef<typeof BaseAutocomplete.List>, "className" | "style"> & {
	sx?: stylex.StyleXStyles;
};

export function AutocompleteList({ sx, ...props }: ListProps) {
	return <BaseAutocomplete.List {...props} {...stylex.props(sx)} />;
}

type GroupProps = Omit<ComponentPropsWithRef<typeof BaseAutocomplete.Group>, "className" | "style"> & {
	sx?: stylex.StyleXStyles;
};

export function AutocompleteGroup({ sx, ...props }: GroupProps) {
	return <BaseAutocomplete.Group {...props} {...stylex.props(sx)} />;
}

type GroupLabelProps = Omit<
	ComponentPropsWithRef<typeof BaseAutocomplete.GroupLabel>,
	"className" | "style"
> & {
	sx?: stylex.StyleXStyles;
};

export function AutocompleteGroupLabel({ sx, ...props }: GroupLabelProps) {
	return <BaseAutocomplete.GroupLabel {...props} {...stylex.props(styles.groupLabel, sx)} />;
}

type ItemProps = Omit<ComponentPropsWithRef<typeof BaseAutocomplete.Item>, "className" | "style"> & {
	sx?: stylex.StyleXStyles;
};

export function AutocompleteItem({ sx, ...props }: ItemProps) {
	return (
		<BaseAutocomplete.Item
			{...props}
			className={({ highlighted }) =>
				stylex.props(styles.item, highlighted && styles.itemHighlighted, sx).className
			}
		/>
	);
}
