import { Button } from "@expensetracker/ui";
import { Link, createFileRoute } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { WifiOff } from "lucide-react";
import { useState } from "react";
import { account } from "../../../account";
import { AuthForm, AuthScreen } from "../../../components/auth-screen";
import { CodeField } from "../../../components/code-field";
import { Collapse } from "../../../components/collapse";
import { FormFields } from "../../../components/form-fields";
import { GoogleButton } from "../../../components/google-button";
import { StatusButton } from "../../../components/status-button";
import { TextField } from "../../../components/text-field";
import { useRequest } from "../../../hooks/use-request";
import { mainPages } from "../../../main-pages";
import { color, font, radius, size, space } from "../../../tokens.stylex";

const styles = stylex.create({
	google: { display: "flex", flexDirection: "column", gap: space.md, paddingBlockEnd: space.md },
	divider: {
		alignItems: "center",
		color: color.inkSoft,
		display: "flex",
		gap: space.sm,
		lineHeight: font.lineLg,
		"::before": { backgroundColor: color.line, content: "''", flex: 1, height: 1 },
		"::after": { backgroundColor: color.line, content: "''", flex: 1, height: 1 },
	},
	bannerSpace: { paddingBlockEnd: space.md },
	banner: {
		alignItems: "center",
		borderColor: color.line,
		borderRadius: radius.xl,
		borderStyle: "solid",
		borderWidth: 1,
		display: "flex",
		gap: space.sm,
		lineHeight: font.lineLg,
		padding: space.sm,
	},
	bannerIcon: {
		alignItems: "center",
		backgroundColor: color.negativeSoft,
		borderRadius: 10,
		color: color.negative,
		display: "flex",
		flexShrink: 0,
		height: size.controlXl,
		justifyContent: "center",
		width: size.controlXl,
	},
	bannerTitle: { fontWeight: font.weightSemibold },
	bannerText: { color: color.inkSoft },
	forgot: {
		alignSelf: "center",
		color: { default: color.inkSoft, ":hover": color.ink },
		lineHeight: font.lineLg,
		marginBlockStart: space.xxxs,
	},
	forgotStrong: {
		color: { default: color.accentText, ":hover": color.accentTextHover },
		fontWeight: font.weightMedium,
	},
});

export const Route = createFileRoute("/_auth/sign-in/")({
	validateSearch: (search): { from?: string } => ({
		from: mainPages.some((page) => page.link.to === search.from) ? String(search.from) : undefined,
	}),
	component: SignInPage,
});

function SignInPage() {
	const { from } = Route.useSearch();
	const navigate = Route.useNavigate();
	const [needsCode, setNeedsCode] = useState(false);
	const returnPage = mainPages.find((page) => page.link.to === from);
	const openApp = () => navigate((returnPage ?? mainPages[0]).link);

	if (needsCode) return <TwoStepForm onSignedIn={openApp} />;
	return (
		<SignInForm
			key={from}
			returnTo={returnPage?.label}
			onAccepted={account.twoStep ? () => setNeedsCode(true) : openApp}
			onGoogle={openApp}
		/>
	);
}

type SignInFormProps = {
	returnTo?: string;
	onAccepted: () => void;
	onGoogle: () => void;
};

function SignInForm({ returnTo, onAccepted, onGoogle }: SignInFormProps) {
	const [email, setEmail] = useState(returnTo ? account.email : "");
	const [password, setPassword] = useState("");
	const [failure, setFailure] = useState<"offline" | "mismatch">();
	const { status, send } = useRequest({
		onDone: onAccepted,
		onError: () => setFailure(navigator.onLine ? "mismatch" : "offline"),
	});

	const signIn = () =>
		send(() => {
			if (!navigator.onLine) throw new Error("No connection");
			if (email !== account.email || password !== account.password) throw new Error("Wrong email or password");
		});

	return (
		<AuthScreen
			title={returnTo ? `Welcome back, ${account.firstName}` : "Sign in to Ledgerly"}
			text={
				returnTo
					? `You were signed out after 30 days. Sign in to return to ${returnTo}.`
					: "Pick up where you left off."
			}
			foot={
				returnTo ? (
					<>
						Someone else?{" "}
						<Button variant="link" nativeButton={false} render={<Link to="/sign-in" />}>
							Use another account
						</Button>
					</>
				) : (
					<>
						New here?{" "}
						<Button variant="link" nativeButton={false} render={<Link to="/create-account" />}>
							Create an account
						</Button>
					</>
				)
			}
		>
			<AuthForm onSubmit={signIn}>
				<div>
					<Collapse>
						{failure === "offline" && (
							<div {...stylex.props(styles.bannerSpace)}>
								<div {...stylex.props(styles.banner)} role="alert">
									<span {...stylex.props(styles.bannerIcon)}>
										<WifiOff size={18} />
									</span>
									<div>
										<p {...stylex.props(styles.bannerTitle)}>We couldn't reach Ledgerly</p>
										<p {...stylex.props(styles.bannerText)}>Check your connection, then try again.</p>
									</div>
								</div>
							</div>
						)}
					</Collapse>
					<Collapse>
						{failure !== "offline" && !returnTo && (
							<div {...stylex.props(styles.google)}>
								<GoogleButton onDone={onGoogle} />
								<div {...stylex.props(styles.divider)}>or</div>
							</div>
						)}
					</Collapse>
					<FormFields disabled={status === "working"}>
						<TextField autoComplete="email" label="Email" type="email" value={email} onChange={setEmail} />
						<TextField
							autoComplete="current-password"
							error={failure === "mismatch" ? "Your email and password don't match." : undefined}
							label="Password"
							type="password"
							value={password}
							onChange={(value) => {
								setPassword(value);
								if (failure === "mismatch") setFailure(undefined);
							}}
						/>
					</FormFields>
				</div>
				<StatusButton
					done={account.twoStep ? "Password accepted" : "Signed in"}
					status={status}
					type="submit"
					working="Signing in…"
				>
					{failure === "offline" ? "Try again" : "Sign in"}
				</StatusButton>
				{!returnTo && (
					<Link
						{...stylex.props(styles.forgot, failure === "mismatch" && styles.forgotStrong)}
						to="/reset-password"
					>
						Forgot your password?
					</Link>
				)}
			</AuthForm>
		</AuthScreen>
	);
}

function TwoStepForm({ onSignedIn }: { onSignedIn: () => void }) {
	const [code, setCode] = useState("");
	const [error, setError] = useState<string>();
	const { status, send } = useRequest({ onDone: onSignedIn });

	return (
		<AuthScreen
			title="Enter your code"
			text="Open your authenticator app and type the code for Ledgerly."
			foot={
				<>
					Lost your phone?{" "}
					<Button variant="link" type="button">
						Use a recovery code
					</Button>
				</>
			}
		>
			<AuthForm
				onSubmit={() => {
					if (code.length === 6) send();
					else setError("Enter all six digits.");
				}}
			>
				<FormFields disabled={status === "working"}>
					<CodeField
						error={error}
						value={code}
						onChange={(value) => {
							setCode(value);
							setError(undefined);
						}}
						onComplete={() => send()}
					/>
				</FormFields>
				<StatusButton done="Signed in" status={status} type="submit" working="Signing in…">
					Sign in
				</StatusButton>
			</AuthForm>
		</AuthScreen>
	);
}
