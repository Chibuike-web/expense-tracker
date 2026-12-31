import { Toggle } from "../toggle";
import { SettingRow } from "./setting-row";
import { useSettings } from "./settings-provider";

type ToggleRowProps = {
	name: "budgetAlerts" | "upcomingBills" | "weeklySummary" | "largeExpenses" | "twoStep";
	title: string;
	hint: string;
};

export function ToggleRow({ name, title, hint }: ToggleRowProps) {
	const { preferences, changePreference } = useSettings();

	return (
		<SettingRow title={title} hint={hint}>
			<Toggle checked={preferences[name]} label={title} onChange={(value) => changePreference(name, value)} />
		</SettingRow>
	);
}
