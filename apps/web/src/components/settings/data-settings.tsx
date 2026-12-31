import { Button } from "@expensetracker/ui";
import { Download } from "lucide-react";
import { useState } from "react";
import { DeleteAccountDialog } from "../delete-account-dialog";
import { SettingRow } from "./setting-row";

export function DataSettings() {
	const [deleteOpen, setDeleteOpen] = useState(false);

	return (
		<div>
			<SettingRow title="Export all expenses">
				<Button variant="tertiary" size="sm" type="button">
					<Download size={16} /> Export CSV
				</Button>
			</SettingRow>
			<SettingRow title="Delete account">
				<Button variant="danger" size="sm" type="button" onClick={() => setDeleteOpen(true)}>
					Delete account
				</Button>
			</SettingRow>
			<DeleteAccountDialog open={deleteOpen} onOpenChange={setDeleteOpen} onDelete={() => setDeleteOpen(false)} />
		</div>
	);
}
