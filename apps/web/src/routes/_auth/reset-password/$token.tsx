import { Button } from "@expensetracker/ui";
import { Link, createFileRoute } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { useState } from "react";
import { account } from "../../../account";
import { AuthForm, AuthScreen } from "../../../components/auth-screen";
import { FormFields } from "../../../components/form-fields";
import { StatusButton } from "../../../components/status-button";
import { TextField } from "../../../components/text-field";
import { useRequest } from "../../../hooks/use-request";

const styles = stylex.create({
	newLink: { width: "100%" },
});

export const Route = createFileRoute("/_auth/reset-password/$token")({
	component: NewPasswordPage,
});

function NewPasswordPage() {
	const { token } = Route.useParams();

	if (token !== account.expiredResetToken) return <NewPasswordForm />;
	return (
		<AuthScreen
			title="This link has expired"
			text="Reset links work for one hour, and only once. Your password hasn't changed."
			foot={
				<Button variant="link" nativeButton={false} render={<Link to="/sign-in" />}>
					Back to sign in
				</Button>
			}
		>
			<Button size="sm" sx={styles.newLink} nativeButton={false} render={<Link to="/reset-password" />}>
				Send a new link
			</Button>
		</AuthScreen>
	);
}

function NewPasswordForm() {
	const navigate = Route.useNavigate();
	const [password, setPassword] = useState("");
	const [confirm, setConfirm] = useState("");
	const [submitted, setSubmitted] = useState(false);
	const { status, send } = useRequest({ onDone: () => navigate({ to: "/dashboard" }) });

	const isPasswordShort = password.length < 10;
	const isConfirmDifferent = password !== confirm;

	return (
		<AuthScreen title="Choose a new password" text="You'll be signed out on your other devices.">
			<AuthForm
				onSubmit={() => {
					setSubmitted(true);
					if (!isPasswordShort && !isConfirmDifferent) send();
				}}
			>
				<FormFields disabled={status === "working"}>
					<TextField
						autoComplete="new-password"
						autoFocus
						error={submitted && isPasswordShort ? "Use at least 10 characters." : undefined}
						hint="At least 10 characters."
						label="New password"
						type="password"
						value={password}
						onChange={setPassword}
					/>
					<TextField
						autoComplete="new-password"
						error={submitted && isConfirmDifferent ? "The two passwords don't match." : undefined}
						label="Type it again"
						type="password"
						value={confirm}
						onChange={setConfirm}
					/>
				</FormFields>
				<StatusButton done="Password saved" status={status} type="submit" working="Saving…">
					Save and sign in
				</StatusButton>
			</AuthForm>
		</AuthScreen>
	);
}
