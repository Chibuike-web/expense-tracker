import { createContext, type ReactNode, useContext, useState } from "react";

const initialProfile = {
	photo: "",
	firstName: "Ada",
	lastName: "Okafor",
	email: "ada.okafor@example.com",
};

const initialPreferences = {
	currency: "Nigerian naira (₦)",
	monthStart: "The 1st",
	weekStart: "Monday",
	dateFormat: "15th Aug 2026",
	budgetAlerts: true,
	upcomingBills: true,
	weeklySummary: false,
	largeExpenses: false,
	twoStep: false,
};

export type Profile = typeof initialProfile;
type Preferences = typeof initialPreferences;

type SettingsContextValue = {
	savedProfile: Profile;
	setSavedProfile: (profile: Profile) => void;
	preferences: Preferences;
	changePreference: <Key extends keyof Preferences>(key: Key, value: Preferences[Key]) => void;
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
	const [savedProfile, setSavedProfile] = useState(initialProfile);
	const [preferences, setPreferences] = useState(initialPreferences);

	const changePreference = <Key extends keyof Preferences>(key: Key, value: Preferences[Key]) =>
		setPreferences((previous) => ({ ...previous, [key]: value }));

	return (
		<SettingsContext value={{ savedProfile, setSavedProfile, preferences, changePreference }}>
			{children}
		</SettingsContext>
	);
}

export function useSettings() {
	const settings = useContext(SettingsContext);
	if (!settings) throw new Error("useSettings must be used inside SettingsProvider");
	return settings;
}
