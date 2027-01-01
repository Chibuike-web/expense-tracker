import { Button } from "@expensetracker/ui";
import { useState } from "react";
import { useRequest } from "../../hooks/use-request";
import { ChangePasswordDialog } from "../change-password-dialog";
import { StatusButton } from "../status-button";
import { SettingRow } from "./setting-row";
import { ToggleRow } from "./toggle-row";

export function SecuritySettings() {
	const [passwordOpen, setPasswordOpen] = useState(false);
	const { status, send } = useRequest();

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
				<StatusButton
					done="Signed out"
					status={status}
					type="button"
					variant="tertiary"
					working="Signing out…"
					onClick={() => send()}
				>
					Sign out others
				</StatusButton>
			</SettingRow>
			<ChangePasswordDialog open={passwordOpen} onOpenChange={setPasswordOpen} />
		</div>
	);
}
