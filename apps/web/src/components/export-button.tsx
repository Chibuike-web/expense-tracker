import { Download } from "lucide-react";
import { useRequest } from "../hooks/use-request";
import { StatusButton } from "./status-button";

export function ExportButton({ label }: { label: string }) {
	const { status, send } = useRequest();

	return (
		<StatusButton
			done="Exported"
			status={status}
			type="button"
			variant="tertiary"
			working="Exporting…"
			onClick={() => send()}
		>
			<Download size={16} /> {label}
		</StatusButton>
	);
}
