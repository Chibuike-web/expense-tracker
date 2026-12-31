import { ThemeTabs } from "../theme-tabs";
import { SelectRow } from "./select-row";
import { SettingRow } from "./setting-row";

export function GeneralSettings() {
	return (
		<div>
			<SettingRow title="Theme">
				<ThemeTabs />
			</SettingRow>
			<SelectRow
				name="currency"
				title="Currency"
				options={["Nigerian naira (₦)", "US dollar ($)", "British pound (£)", "Euro (€)"]}
			/>
			<SelectRow
				name="monthStart"
				title="Month starts on"
				hint="Budgets reset on this day."
				options={["The 1st", "The 5th", "The 15th", "The 25th"]}
			/>
			<SelectRow name="weekStart" title="Week starts on" options={["Monday", "Sunday", "Saturday"]} />
			<SelectRow
				name="dateFormat"
				title="Date format"
				options={["15th Aug 2026", "15/08/2026", "08/15/2026", "2026-08-15"]}
			/>
		</div>
	);
}
