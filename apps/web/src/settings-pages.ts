import { linkOptions } from "@tanstack/react-router";
import { Bell, Database, Keyboard, Settings, ShieldCheck, UserRound } from "lucide-react";

export const settingsPages = [
	{
		label: "Profile",
		icon: UserRound,
		link: linkOptions({ to: "/settings" }),
		settings: [
			{ label: "Profile photo", words: "picture avatar image" },
			{ label: "Name", words: "first last full" },
			{ label: "Email", words: "address" },
		],
	},
	{
		label: "General",
		icon: Settings,
		link: linkOptions({ to: "/settings/general" }),
		settings: [
			{ label: "Theme", words: "dark light system mode colour color appearance" },
			{ label: "Currency", words: "money naira dollar pound euro" },
			{ label: "Month starts on", words: "budget reset" },
			{ label: "Week starts on", words: "monday sunday" },
			{ label: "Date format", words: "day month year" },
		],
	},
	{
		label: "Notifications",
		icon: Bell,
		link: linkOptions({ to: "/settings/notifications" }),
		settings: [
			{ label: "Budget alerts", words: "limit" },
			{ label: "Upcoming bills", words: "recurring due" },
			{ label: "Weekly summary", words: "email" },
			{ label: "Large expenses", words: "alert" },
		],
	},
	{
		label: "Keyboard",
		icon: Keyboard,
		link: linkOptions({ to: "/settings/keyboard" }),
		settings: [
			{ label: "Search", words: "shortcut" },
			{ label: "Collapse sidebar", words: "shortcut" },
		],
	},
	{
		label: "Security",
		icon: ShieldCheck,
		link: linkOptions({ to: "/settings/security" }),
		settings: [
			{ label: "Password", words: "change" },
			{ label: "Two-step verification", words: "2fa code authenticator" },
			{ label: "Signed-in devices", words: "sign out" },
		],
	},
	{
		label: "Your data",
		icon: Database,
		link: linkOptions({ to: "/settings/data" }),
		settings: [
			{ label: "Export all expenses", words: "csv download" },
			{ label: "Delete account", words: "remove close" },
		],
	},
];

export function settingId(label: string) {
	return label.toLowerCase().replaceAll(" ", "-");
}

export const settings = settingsPages.flatMap((page) =>
	page.settings.map((setting) => ({
		id: settingId(setting.label),
		label: setting.label,
		keywords: `${setting.words} ${page.label}`,
		pageLabel: page.label,
		icon: page.icon,
		link: { ...page.link, hash: settingId(setting.label) },
	})),
);
