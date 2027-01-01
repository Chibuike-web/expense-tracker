import { Button } from "@expensetracker/ui";
import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { DeleteAccountDialog } from "../delete-account-dialog";
import { ExportButton } from "../export-button";
import { SettingRow } from "./setting-row";

export function DataSettings() {
	const [deleteOpen, setDeleteOpen] = useState(false);
	const navigate = useNavigate();

	return (
		<div>
			<SettingRow title="Export all expenses">
				<ExportButton label="Export CSV" />
			</SettingRow>
			<SettingRow title="Delete account">
				<Button variant="danger" size="sm" type="button" onClick={() => setDeleteOpen(true)}>
					Delete account
				</Button>
			</SettingRow>
			<DeleteAccountDialog
				open={deleteOpen}
				onOpenChange={setDeleteOpen}
				onDeleted={() => navigate({ to: "/sign-in" })}
			/>
		</div>
	);
}
