import {
	DropdownMenuContent,
	DropdownMenuRadioGroup,
	DropdownMenuRadioItem,
	DropdownMenuSub,
	DropdownMenuSubTrigger,
} from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { SunMoon } from "lucide-react";
import { changeTheme, themes, useTheme } from "../hooks/use-theme";

const styles = stylex.create({
	menu: { width: 160 },
});

export function ThemeMenu() {
	const theme = useTheme();

	return (
		<DropdownMenuSub>
			<DropdownMenuSubTrigger>
				<SunMoon size={16} />
				Theme
			</DropdownMenuSubTrigger>
			<DropdownMenuContent side="right" sideOffset={8} sx={styles.menu}>
				<DropdownMenuRadioGroup aria-label="Theme" value={theme} onValueChange={changeTheme}>
					{themes.map(({ value, label, Icon }) => (
						<DropdownMenuRadioItem key={value} value={value}>
							<Icon size={16} />
							{label}
						</DropdownMenuRadioItem>
					))}
				</DropdownMenuRadioGroup>
			</DropdownMenuContent>
		</DropdownMenuSub>
	);
}
