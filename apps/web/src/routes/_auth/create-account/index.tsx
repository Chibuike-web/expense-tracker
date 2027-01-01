import { Button } from "@expensetracker/ui";
import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { account } from "../../../account";
import { AuthForm, AuthScreen } from "../../../components/auth-screen";
import { CodeField } from "../../../components/code-field";
import { FormFields } from "../../../components/form-fields";
import { GoogleButton } from "../../../components/google-button";
import { StatusButton } from "../../../components/status-button";
import { TextField } from "../../../components/text-field";
import { useRequest } from "../../../hooks/use-request";

export const Route = createFileRoute("/_auth/create-account/")({
	component: CreateAccountPage,
});

function CreateAccountPage() {
	const navigate = Route.useNavigate();
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [needsCode, setNeedsCode] = useState(false);
	const openApp = () => navigate({ to: "/dashboard" });

	if (needsCode) {
		return <ConfirmEmailForm email={email} onChangeEmail={() => setNeedsCode(false)} onConfirmed={openApp} />;
	}
	return (
		<CreateAccountForm
			name={name}
			email={email}
			onNameChange={setName}
			onEmailChange={setEmail}
			onCreated={() => setNeedsCode(true)}
			onGoogle={openApp}
		/>
	);
}

type CreateAccountFormProps = {
	name: string;
	email: string;
	onNameChange: (name: string) => void;
	onEmailChange: (email: string) => void;
	onCreated: () => void;
	onGoogle: () => void;
};

function CreateAccountForm({ name, email, onNameChange, onEmailChange, onCreated, onGoogle }: CreateAccountFormProps) {
	const [password, setPassword] = useState("");
	const [submitted, setSubmitted] = useState(false);
	const [usedEmail, setUsedEmail] = useState<string>();
	const { status, send } = useRequest({ onDone: onCreated, onError: () => setUsedEmail(email) });

	const isNameMissing = name.trim() === "";
	const isEmailInvalid = !/^\S+@\S+\.\S+$/.test(email);
	const isPasswordShort = password.length < 10;

	let emailError: string | undefined;
	if (submitted && isEmailInvalid) {
		emailError = "Enter an email like name@example.com";
	} else if (usedEmail && email === usedEmail) {
		emailError = "This email already has an account. Sign in, or use another email.";
	}

	return (
		<AuthScreen
			title="Create your account"
			text="See where your money goes each month."
			foot={
				<>
					Already have an account?{" "}
					<Button variant="link" nativeButton={false} render={<Link to="/sign-in" />}>
						Sign in
					</Button>
				</>
			}
		>
			<AuthForm
				onSubmit={() => {
					setSubmitted(true);
					if (isNameMissing || isEmailInvalid || isPasswordShort) return;
					send(() => {
						if (email === account.email) throw new Error("Email already used");
					});
				}}
			>
				<GoogleButton onDone={onGoogle} />
				<FormFields disabled={status === "working"}>
					<TextField
						autoComplete="name"
						error={submitted && isNameMissing ? "Enter your name." : undefined}
						label="Name"
						value={name}
						onChange={onNameChange}
					/>
					<TextField
						autoComplete="email"
						error={emailError}
						label="Email"
						type="email"
						value={email}
						onChange={onEmailChange}
					/>
					<TextField
						autoComplete="new-password"
						error={submitted && isPasswordShort ? "Use at least 10 characters." : undefined}
						hint="At least 10 characters."
						label="Password"
						type="password"
						value={password}
						onChange={setPassword}
					/>
				</FormFields>
				<StatusButton done="Account created" status={status} type="submit" working="Creating account…">
					Create account
				</StatusButton>
			</AuthForm>
		</AuthScreen>
	);
}

type ConfirmEmailFormProps = {
	email: string;
	onChangeEmail: () => void;
	onConfirmed: () => void;
};

function ConfirmEmailForm({ email, onChangeEmail, onConfirmed }: ConfirmEmailFormProps) {
	const [code, setCode] = useState("");
	const [isExpired, setIsExpired] = useState(false);
	const [error, setError] = useState<string>();
	const confirmation = useRequest({
		onDone: onConfirmed,
		onError: () => {
			setIsExpired(true);
			setError("This code has expired. Send a new one to carry on.");
		},
	});
	const resend = useRequest();
	const isSending = resend.status === "working" || resend.status === "done";

	const confirm = (value: string) =>
		confirmation.send(() => {
			if (value === account.expiredCode) throw new Error("Code expired");
		});

	const sendNewCode = () =>
		resend.send(() => {
			setCode("");
			setIsExpired(false);
			setError(undefined);
		});

	return (
		<AuthScreen
			title="Check your email"
			text={`We sent a six-digit code to ${email}.`}
			foot={
				isExpired ? (
					<>
						Wrong address?{" "}
						<Button variant="link" type="button" onClick={onChangeEmail}>
							Change your email
						</Button>
					</>
				) : (
					<>
						Nothing there?{" "}
						<Button variant="link" type="button" disabled={confirmation.status !== "idle"} onClick={sendNewCode}>
							Send a new code
						</Button>
					</>
				)
			}
		>
			<AuthForm
				onSubmit={() => {
					if (isExpired) sendNewCode();
					else if (code.length === 6) confirm(code);
					else setError("Enter all six digits.");
				}}
			>
				<FormFields disabled={confirmation.status === "working" || resend.status === "working"}>
					<CodeField
						error={error}
						hint="The code works for 15 minutes."
						value={code}
						onChange={(value) => {
							setCode(value);
							setIsExpired(false);
							setError(undefined);
						}}
						onComplete={confirm}
					/>
				</FormFields>
				{isExpired || isSending ? (
					<StatusButton key="resend" done="New code sent" status={resend.status} type="submit" working="Sending…">
						Send a new code
					</StatusButton>
				) : (
					<StatusButton
						key="confirm"
						done="Email confirmed"
						status={confirmation.status}
						type="submit"
						working="Checking…"
					>
						Confirm email
					</StatusButton>
				)}
			</AuthForm>
		</AuthScreen>
	);
}
