import { Monitor, Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

export const themes = [
	{ value: "system", label: "System", Icon: Monitor },
	{ value: "light", label: "Light", Icon: Sun },
	{ value: "dark", label: "Dark", Icon: Moon },
];

function subscribe(onChange: () => void) {
	window.addEventListener("themechange", onChange);
	return () => window.removeEventListener("themechange", onChange);
}

function readTheme() {
	return localStorage.getItem("theme") ?? "system";
}

export function changeTheme(theme: string) {
	const root = document.documentElement;
	if (theme === "system") {
		localStorage.removeItem("theme");
		root.style.colorScheme = "";
	} else {
		localStorage.setItem("theme", theme);
		root.style.colorScheme = theme;
	}
	window.dispatchEvent(new Event("themechange"));
}

export function useTheme() {
	return useSyncExternalStore(subscribe, readTheme);
}
