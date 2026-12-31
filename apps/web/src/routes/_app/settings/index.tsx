import { createFileRoute } from "@tanstack/react-router";
import { ProfileSettings } from "../../../components/settings/profile-settings";

export const Route = createFileRoute("/_app/settings/")({
	component: ProfileSettings,
});
