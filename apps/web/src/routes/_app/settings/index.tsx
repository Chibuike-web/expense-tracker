import {
	Button,
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@expensetracker/ui";
import { createFileRoute } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { Check, Download } from "lucide-react";
import { useState, useTransition } from "react";
import { ChangePasswordDialog } from "../../../components/change-password-dialog";
import { DeleteAccountDialog } from "../../../components/delete-account-dialog";
import { PhotoPicker } from "../../../components/photo-picker";
import { TextField } from "../../../components/text-field";
import { ThemeTabs } from "../../../components/theme-tabs";
import { Toggle } from "../../../components/toggle";
import { page } from "../../../ui-styles";
import { color, font, radius, size, space } from "../../../tokens.stylex";

const styles = stylex.create({
	header: {
		alignItems: "center",
		columnGap: space.xl,
		display: "flex",
		flexWrap: "wrap",
		justifyContent: "space-between",
		minHeight: size.controlLg,
		rowGap: space.xs,
	},
	title: {
		color: color.ink,
		fontSize: font.sizeHeading,
		fontWeight: font.weightSemibold,
		lineHeight: font.leadingTight,
	},
	actions: { alignItems: "center", display: "flex", gap: space.xs },
	savedNote: {
		alignItems: "center",
		color: color.positive,
		display: "flex",
		flexBasis: { default: "auto", "@media (max-width: 560px)": "100%" },
		fontSize: font.sizeSm,
		gap: space.xxs,
		justifyContent: "flex-end",
		marginLeft: "auto",
		order: { default: 0, "@media (max-width: 560px)": 1 },
	},
	section: {
		borderTopColor: color.line,
		borderTopStyle: "solid",
		borderTopWidth: 1,
		display: "grid",
		gap: space.md,
		gridTemplateColumns: {
			default: "280px minmax(0, 560px)",
			"@media (max-width: 860px)": "1fr",
		},
		columnGap: space.xl,
		marginTop: space.md,
		paddingBlock: space.lg,
	},
	sectionTitle: { color: color.ink, fontSize: font.sizeBase, fontWeight: font.weightSemibold },
	sectionCopy: { color: color.inkFaint, fontSize: font.sizeSm, marginTop: space.xxs },
	fields: { display: "flex", flexDirection: "column", gap: space.md, minWidth: 0 },
	pair: {
		display: "grid",
		gap: space.md,
		gridTemplateColumns: { default: "repeat(2, minmax(0, 1fr))", "@media (max-width: 560px)": "1fr" },
	},
	profile: { alignItems: "flex-start", display: "flex", gap: space.md, justifyContent: "space-between" },
	photoError: { color: color.negative, fontSize: font.sizeSm, marginTop: space.xxs },
	hint: { color: color.inkFaint, fontSize: font.sizeSm },
	selectField: { display: "flex", flexDirection: "column", gap: space.xs },
	label: { color: color.inkSoft, fontSize: font.sizeBase },
	rows: { display: "flex", flexDirection: "column" },
	row: {
		alignItems: "center",
		borderTopColor: color.lineSoft,
		borderTopStyle: "solid",
		borderTopWidth: { default: 1, ":first-child": 0 },
		display: "flex",
		gap: space.md,
		justifyContent: "space-between",
		paddingBlock: space.sm,
	},
	rowText: { display: "flex", flexDirection: "column", gap: space.xxxs, minWidth: 0 },
	rowTitle: { color: color.ink, fontWeight: font.weightMedium },
});

const currencies = ["Nigerian naira (₦)", "US dollar ($)", "British pound (£)", "Euro (€)"];
const monthDays = ["The 1st", "The 5th", "The 15th", "The 25th"];
const weekDays = ["Monday", "Sunday", "Saturday"];
const dateFormats = ["15th Aug 2026", "15/08/2026", "08/15/2026", "2026-08-15"];

const initial = {
	photo: "",
	firstName: "Ada",
	lastName: "Okafor",
	email: "ada.okafor@example.com",
	currency: currencies[0],
	monthStart: monthDays[0],
	weekStart: weekDays[0],
	dateFormat: dateFormats[0],
	budgetAlerts: true,
	upcomingBills: true,
	weeklySummary: false,
	largeExpenses: false,
	twoStep: false,
};

type Settings = typeof initial;

export const Route = createFileRoute("/_app/settings/")({
	component: SettingsPage,
});

function SettingsPage() {
	const [saved, setSaved] = useState(initial);
	const [draft, setDraft] = useState(initial);
	const [showSaved, setShowSaved] = useState(false);
	const [emailError, setEmailError] = useState<string>();
	const [photoError, setPhotoError] = useState<string>();
	const [passwordOpen, setPasswordOpen] = useState(false);
	const [deleteOpen, setDeleteOpen] = useState(false);
	const [isSaving, startSave] = useTransition();

	const dirty = JSON.stringify(draft) !== JSON.stringify(saved);

	const change = <Key extends keyof Settings>(key: Key, value: Settings[Key]) => {
		setDraft((previous) => ({ ...previous, [key]: value }));
		setShowSaved(false);
		if (key === "email") setEmailError(undefined);
	};

	const pickPhoto = (file: File) => {
		if (!["image/png", "image/jpeg"].includes(file.type) || file.size > 2 * 1024 * 1024) {
			setPhotoError("Choose a PNG or JPG up to 2 MB.");
			return;
		}
		setPhotoError(undefined);
		change("photo", URL.createObjectURL(file));
	};

	const save = () => {
		if (!/^\S+@\S+\.\S+$/.test(draft.email)) {
			setEmailError("Enter a valid email address.");
			return;
		}
		startSave(async () => {
			await new Promise((resolve) => setTimeout(resolve, 600));
			setSaved(draft);
			setShowSaved(true);
		});
	};

	const select = (label: string, key: "currency" | "monthStart" | "weekStart" | "dateFormat", options: string[], hint?: string) => (
		<div {...stylex.props(styles.selectField)}>
			<span {...stylex.props(styles.label)}>{label}</span>
			<Select value={draft[key]} onValueChange={(value) => value && change(key, value)}>
				<SelectTrigger aria-label={label}>
					<SelectValue />
				</SelectTrigger>
				<SelectContent>
					{options.map((option) => (
						<SelectItem key={option} value={option}>
							{option}
						</SelectItem>
					))}
				</SelectContent>
			</Select>
			{hint && <span {...stylex.props(styles.hint)}>{hint}</span>}
		</div>
	);

	const toggleRow = (
		key: "budgetAlerts" | "upcomingBills" | "weeklySummary" | "largeExpenses" | "twoStep",
		title: string,
		description: string,
	) => (
		<div {...stylex.props(styles.row)}>
			<div {...stylex.props(styles.rowText)}>
				<span {...stylex.props(styles.rowTitle)}>{title}</span>
				<span {...stylex.props(styles.hint)}>{description}</span>
			</div>
			<Toggle checked={draft[key]} label={title} onChange={(value) => change(key, value)} />
		</div>
	);

	return (
		<div {...stylex.props(page.root)}>
			<header {...stylex.props(styles.header)}>
				<h1 {...stylex.props(styles.title)}>Settings</h1>
				{showSaved && (
					<span {...stylex.props(styles.savedNote)} role="status">
						<Check size={14} /> Changes saved
					</span>
				)}
				<div {...stylex.props(styles.actions)}>
					<Button
						variant="secondary"
						size="sm"
						type="button"
						disabled={!dirty || isSaving}
						onClick={() => {
							setDraft(saved);
							setEmailError(undefined);
							setPhotoError(undefined);
						}}
					>
						Discard
					</Button>
					<Button size="sm" type="button" disabled={!dirty || isSaving} onClick={save}>
						<Check size={16} /> {isSaving ? "Saving…" : "Save changes"}
					</Button>
				</div>
			</header>

			<section {...stylex.props(styles.section)}>
				<div {...stylex.props(styles.profile)}>
					<div>
						<h2 {...stylex.props(styles.sectionTitle)}>Profile</h2>
						<p {...stylex.props(styles.sectionCopy)}>Your name and the email Ledgerly sends receipts and summaries to.</p>
						{photoError && (
							<p {...stylex.props(styles.photoError)} role="alert">
								{photoError}
							</p>
						)}
					</div>
					<PhotoPicker initials="AO" photo={draft.photo} onPick={pickPhoto} />
				</div>
				<div {...stylex.props(styles.fields)}>
					<div {...stylex.props(styles.pair)}>
						<TextField label="First name" value={draft.firstName} onChange={(value) => change("firstName", value)} />
						<TextField label="Last name" value={draft.lastName} onChange={(value) => change("lastName", value)} />
					</div>
					<TextField
						error={emailError}
						hint="We send receipts and weekly summaries here."
						label="Email"
						type="email"
						value={draft.email}
						onChange={(value) => change("email", value)}
					/>
				</div>
			</section>

			<section {...stylex.props(styles.section)}>
				<div>
					<h2 {...stylex.props(styles.sectionTitle)}>Preferences</h2>
					<p {...stylex.props(styles.sectionCopy)}>How Ledgerly looks, and how it shows amounts and dates.</p>
				</div>
				<div {...stylex.props(styles.fields)}>
					<ThemeTabs />
					{select("Currency", "currency", currencies, "Used for every amount in your ledger.")}
					<div {...stylex.props(styles.pair)}>
						{select("Month starts on", "monthStart", monthDays, "Budgets reset on this day.")}
						{select("Week starts on", "weekStart", weekDays)}
					</div>
					{select("Date format", "dateFormat", dateFormats)}
				</div>
			</section>

			<section {...stylex.props(styles.section)}>
				<div>
					<h2 {...stylex.props(styles.sectionTitle)}>Notifications</h2>
					<p {...stylex.props(styles.sectionCopy)}>Choose what Ledgerly tells you about, and when.</p>
				</div>
				<div {...stylex.props(styles.rows)}>
					{toggleRow("budgetAlerts", "Budget alerts", "Tell me when a category reaches 80% and 100% of its limit.")}
					{toggleRow("upcomingBills", "Upcoming bills", "Remind me two days before a recurring expense is due.")}
					{toggleRow("weeklySummary", "Weekly summary", "A Monday email with last week's spending.")}
					{toggleRow("largeExpenses", "Large expenses", "Flag any single expense over ₦100,000.")}
				</div>
			</section>

			<section {...stylex.props(styles.section)}>
				<div>
					<h2 {...stylex.props(styles.sectionTitle)}>Security</h2>
					<p {...stylex.props(styles.sectionCopy)}>Keep your account and ledger safe.</p>
				</div>
				<div {...stylex.props(styles.rows)}>
					<div {...stylex.props(styles.row)}>
						<div {...stylex.props(styles.rowText)}>
							<span {...stylex.props(styles.rowTitle)}>Password</span>
							<span {...stylex.props(styles.hint)}>Last changed 3 months ago.</span>
						</div>
						<Button variant="secondary" size="sm" type="button" onClick={() => setPasswordOpen(true)}>
							Change password
						</Button>
					</div>
					{toggleRow("twoStep", "Two-step verification", "Ask for a code from your authenticator app when you sign in.")}
					<div {...stylex.props(styles.row)}>
						<div {...stylex.props(styles.rowText)}>
							<span {...stylex.props(styles.rowTitle)}>Signed-in devices</span>
							<span {...stylex.props(styles.hint)}>Chrome on Windows and Ledgerly on iPhone.</span>
						</div>
						<Button variant="secondary" size="sm" type="button">
							Sign out others
						</Button>
					</div>
				</div>
			</section>

			<section {...stylex.props(styles.section)}>
				<div>
					<h2 {...stylex.props(styles.sectionTitle)}>Your data</h2>
					<p {...stylex.props(styles.sectionCopy)}>Take your records with you, or remove them for good.</p>
				</div>
				<div {...stylex.props(styles.rows)}>
					<div {...stylex.props(styles.row)}>
						<div {...stylex.props(styles.rowText)}>
							<span {...stylex.props(styles.rowTitle)}>Export all expenses</span>
							<span {...stylex.props(styles.hint)}>Download every expense as a CSV file.</span>
						</div>
						<Button variant="secondary" size="sm" type="button">
							<Download size={16} /> Export CSV
						</Button>
					</div>
					<div {...stylex.props(styles.row)}>
						<div {...stylex.props(styles.rowText)}>
							<span {...stylex.props(styles.rowTitle)}>Delete account</span>
							<span {...stylex.props(styles.hint)}>Removes your ledger and everything in it. This can't be undone.</span>
						</div>
						<Button variant="danger" size="sm" type="button" onClick={() => setDeleteOpen(true)}>
							Delete account
						</Button>
					</div>
				</div>
			</section>

			<ChangePasswordDialog
				open={passwordOpen}
				onOpenChange={setPasswordOpen}
				onUpdated={() => setShowSaved(true)}
			/>
			<DeleteAccountDialog open={deleteOpen} onOpenChange={setDeleteOpen} onDelete={() => setDeleteOpen(false)} />
		</div>
	);
}
