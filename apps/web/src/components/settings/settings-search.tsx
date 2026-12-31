import {
	Autocomplete,
	AutocompleteEmpty,
	AutocompleteInput,
	AutocompleteItem,
	AutocompleteList,
	AutocompletePopup,
	Button,
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from "@expensetracker/ui";
import { useNavigate } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { Search } from "lucide-react";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { settings } from "../../settings-pages";
import { color, font, radius, size, space } from "../../tokens.stylex";

const styles = stylex.create({
	field: {
		alignItems: "center",
		backgroundColor: {
			default: "transparent",
			":hover": color.sidebarHover,
			":focus-within": color.sidebarHover,
		},
		borderRadius: radius.full,
		color: color.sidebarMuted,
		cursor: "text",
		display: "flex",
		gap: space.xs,
		height: size.controlMd,
		paddingInline: space.insetMd,
	},
	input: {
		flex: 1,
		fontWeight: font.weightMedium,
		"::placeholder": { color: color.sidebarMuted },
	},
	collapsed: { color: color.sidebarMuted, height: size.controlMd, width: size.controlMd },
	icon: { display: "inline-flex", flexShrink: 0 },
	item: {
		alignItems: "center",
		borderRadius: radius.full,
		display: "flex",
		gap: space.xs,
		height: size.controlMd,
		paddingInline: 9,
		whiteSpace: "nowrap",
	},
	itemIcon: { color: color.inkSoft, display: "inline-flex", flexShrink: 0 },
	page: { color: color.inkFaint, fontSize: font.sizeSm, marginInlineStart: "auto" },
	empty: { color: color.inkSoft, margin: 0, paddingBlock: space.md, textAlign: "center" },
});

type SettingsSearchProps = { collapsed: boolean; onExpand: () => void };

export function SettingsSearch({ collapsed, onExpand }: SettingsSearchProps) {
	const navigate = useNavigate();
	const fieldRef = useRef<HTMLLabelElement>(null);
	const inputRef = useRef<HTMLInputElement>(null);
	const [query, setQuery] = useState("");

	if (collapsed) {
		return (
			<Tooltip>
				<TooltipTrigger
					render={
						<Button
							variant="ghost"
							size="iconSm"
							sx={styles.collapsed}
							type="button"
							aria-label="Search settings"
							onClick={() => {
								flushSync(onExpand);
								inputRef.current?.focus();
							}}
						>
							<Search size={16} />
						</Button>
					}
				/>
				<TooltipContent side="right" sideOffset={12}>
					Search settings
				</TooltipContent>
			</Tooltip>
		);
	}

	return (
		<Autocomplete
			items={settings}
			itemToStringValue={(setting) => setting.label}
			filter={(setting, text) =>
				`${setting.label} ${setting.keywords}`.toLowerCase().includes(text.trim().toLowerCase())
			}
			autoHighlight="always"
			value={query}
			onValueChange={(value, details) => setQuery(details.reason === "item-press" ? "" : value)}
		>
			<label {...stylex.props(styles.field)} ref={fieldRef}>
				<span {...stylex.props(styles.icon)}>
					<Search size={16} />
				</span>
				<AutocompleteInput
					ref={inputRef}
					sx={styles.input}
					aria-label="Search settings"
					placeholder="Search settings"
				/>
			</label>
			<AutocompletePopup anchor={fieldRef}>
				<AutocompleteEmpty>
					<p {...stylex.props(styles.empty)}>No settings found</p>
				</AutocompleteEmpty>
				<AutocompleteList>
					{(setting: (typeof settings)[number]) => (
						<AutocompleteItem
							key={setting.id}
							value={setting}
							sx={styles.item}
							onClick={() => navigate(setting.link)}
						>
							<span {...stylex.props(styles.itemIcon)}>
								<setting.icon size={16} />
							</span>
							{setting.label}
							<span {...stylex.props(styles.page)}>{setting.pageLabel}</span>
						</AutocompleteItem>
					)}
				</AutocompleteList>
			</AutocompletePopup>
		</Autocomplete>
	);
}
