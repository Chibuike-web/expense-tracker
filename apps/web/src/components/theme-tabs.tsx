import { Tab, Tabs } from "@expensetracker/ui";
import { changeTheme, themes, useTheme } from "../hooks/use-theme";

export function ThemeTabs() {
	const theme = useTheme();

	return (
		<Tabs aria-label="Theme" value={theme} onValueChange={changeTheme}>
			{themes.map(({ value, label, Icon }) => (
				<Tab key={value} value={value}>
					<Icon size={16} /> {label}
				</Tab>
			))}
		</Tabs>
	);
}
