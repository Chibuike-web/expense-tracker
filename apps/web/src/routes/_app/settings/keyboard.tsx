import { createFileRoute } from "@tanstack/react-router";
import { KeyboardSettings } from "../../../components/settings/keyboard-settings";

export const Route = createFileRoute("/_app/settings/keyboard")({
	component: KeyboardSettings,
});
