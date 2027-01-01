import { Button } from "@expensetracker/ui";
import { Link, createFileRoute } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { useState } from "react";
import { AuthForm, AuthScreen } from "../../../components/auth-screen";
import { FormFields } from "../../../components/form-fields";
import { StatusButton } from "../../../components/status-button";
import { TextField } from "../../../components/text-field";
import { useRequest } from "../../../hooks/use-request";

const styles = stylex.create({
	back: { width: "100%" },
});

export const Route = createFileRoute("/_auth/reset-password/")({
	component: ResetPasswordPage,
});

function ResetPasswordPage() {
	const [email, setEmail] = useState("");
	const [isSent, setIsSent] = useState(false);

	if (!isSent) return <SendLinkForm email={email} onEmailChange={setEmail} onSent={() => setIsSent(true)} />;
	return (
		<AuthScreen
			title="Check your email"
			text={`If ${email} has an account, a reset link is on its way. It works for one hour.`}
			foot={
				<>
					Nothing there?{" "}
					<Button variant="link" type="button" onClick={() => setIsSent(false)}>
						Send it again
					</Button>
				</>
			}
		>
			<Button variant="secondary" size="sm" sx={styles.back} nativeButton={false} render={<Link to="/sign-in" />}>
				Back to sign in
			</Button>
		</AuthScreen>
	);
}

type SendLinkFormProps = {
	email: string;
	onEmailChange: (email: string) => void;
	onSent: () => void;
};

function SendLinkForm({ email, onEmailChange, onSent }: SendLinkFormProps) {
	const [submitted, setSubmitted] = useState(false);
	const { status, send } = useRequest({ onDone: onSent });
	const isEmailInvalid = !/^\S+@\S+\.\S+$/.test(email);

	return (
		<AuthScreen
			title="Reset your password"
			text="We'll email you a link to choose a new one."
			foot={
				<Button variant="link" nativeButton={false} render={<Link to="/sign-in" />}>
					Back to sign in
				</Button>
			}
		>
			<AuthForm
				onSubmit={() => {
					setSubmitted(true);
					if (!isEmailInvalid) send();
				}}
			>
				<FormFields disabled={status === "working"}>
					<TextField
						autoComplete="email"
						autoFocus
						error={submitted && isEmailInvalid ? "Enter an email like name@example.com" : undefined}
						label="Email"
						type="email"
						value={email}
						onChange={onEmailChange}
					/>
				</FormFields>
				<StatusButton done="Link sent" status={status} type="submit" working="Sending…">
					Send the link
				</StatusButton>
			</AuthForm>
		</AuthScreen>
	);
}
