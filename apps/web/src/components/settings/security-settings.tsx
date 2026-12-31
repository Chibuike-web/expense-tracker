import { Button, useToast } from "@expensetracker/ui";
import { useState } from "react";
import { ChangePasswordDialog } from "../change-password-dialog";
import { SettingRow } from "./setting-row";
import { ToggleRow } from "./toggle-row";

export function SecuritySettings() {
	const [passwordOpen, setPasswordOpen] = useState(false);
	const toast = useToast();

	return (
		<div>
			<SettingRow title="Password">
				<Button variant="tertiary" size="sm" type="button" onClick={() => setPasswordOpen(true)}>
					Change password
				</Button>
			</SettingRow>
			<ToggleRow
				name="twoStep"
				title="Two-step verification"
				hint="A code from your authenticator app when you sign in."
			/>
			<SettingRow title="Signed-in devices" hint="Chrome on Windows and Ledgerly on iPhone.">
				<Button variant="tertiary" size="sm" type="button">
					Sign out others
				</Button>
			</SettingRow>
			<ChangePasswordDialog
				open={passwordOpen}
				onOpenChange={setPasswordOpen}
				onUpdated={() =>
					toast.add({
						title: "Password updated",
						description: "Other devices will ask for the new password.",
					})
				}
			/>
		</div>
	);
}
