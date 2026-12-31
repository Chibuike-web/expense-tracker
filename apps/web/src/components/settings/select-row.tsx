import { Button, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@expensetracker/ui";
import { ChevronDown } from "lucide-react";
import { useMediaQuery } from "../../hooks/use-media-query";
import { field } from "../../ui-styles";
import { MenuDrawer, MenuDrawerItem } from "../menu-drawer";
import { SettingRow } from "./setting-row";
import { useSettings } from "./settings-provider";

type SelectRowProps = {
	name: "currency" | "monthStart" | "weekStart" | "dateFormat";
	title: string;
	hint?: string;
	options: string[];
};

export function SelectRow({ name, title, hint, options }: SelectRowProps) {
	const { preferences, changePreference } = useSettings();
	const isMobile = useMediaQuery("(max-width: 720px)");

	return (
		<SettingRow title={title} hint={hint}>
			{isMobile ? (
				<MenuDrawer
					title={title}
					trigger={
						<Button variant="tertiary" size="sm" type="button" aria-label={title} sx={field.drawerTrigger}>
							{preferences[name]}
							<ChevronDown size={16} />
						</Button>
					}
				>
					{options.map((option) => (
						<MenuDrawerItem
							key={option}
							selected={option === preferences[name]}
							onClick={() => changePreference(name, option)}
						>
							{option}
						</MenuDrawerItem>
					))}
				</MenuDrawer>
			) : (
				<Select value={preferences[name]} onValueChange={(value) => value && changePreference(name, value)}>
					<SelectTrigger aria-label={title}>
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						{options.map((option) => (
							<SelectItem key={option} value={option}>
								{option}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			)}
		</SettingRow>
	);
}
