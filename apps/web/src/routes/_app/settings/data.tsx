import { createFileRoute } from "@tanstack/react-router";
import { DataSettings } from "../../../components/settings/data-settings";

export const Route = createFileRoute("/_app/settings/data")({
	component: DataSettings,
});
