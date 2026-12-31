import { ToggleRow } from "./toggle-row";

export function NotificationSettings() {
	return (
		<div>
			<ToggleRow
				name="budgetAlerts"
				title="Budget alerts"
				hint="When a category reaches 80% and 100% of its limit."
			/>
			<ToggleRow name="upcomingBills" title="Upcoming bills" hint="Two days before a recurring expense is due." />
			<ToggleRow name="weeklySummary" title="Weekly summary" hint="Every Monday, by email." />
			<ToggleRow name="largeExpenses" title="Large expenses" hint="Any single expense over ₦100,000." />
		</div>
	);
}
