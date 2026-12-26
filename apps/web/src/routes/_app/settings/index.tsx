import {
	Button,
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
	useToast,
} from "@expensetracker/ui";
import { createFileRoute } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { Check, ChevronDown, Download } from "lucide-react";
import { useState, useTransition } from "react";
import { ChangePasswordDialog } from "../../../components/change-password-dialog";
import { DeleteAccountDialog } from "../../../components/delete-account-dialog";
import { MenuDrawer, MenuDrawerItem } from "../../../components/menu-drawer";
import { PhotoPicker } from "../../../components/photo-picker";
import { TextField } from "../../../components/text-field";
import { ThemeTabs } from "../../../components/theme-tabs";
import { Toggle } from "../../../components/toggle";
import { useMediaQuery } from "../../../hooks/use-media-query";
import { field, page } from "../../../ui-styles";
import { color, font, radius, size, space } from "../../../tokens.stylex";

const styles = stylex.create({
	header: {
		alignItems: "center",
		borderBottomColor: color.line,
		borderBottomStyle: "solid",
		borderBottomWidth: { default: 1, "@media (max-width: 720px)": 0 },
		boxSizing: "content-box",
		display: "flex",
		minHeight: size.controlLg,
		paddingBlockEnd: { default: space.xs, "@media (max-width: 720px)": 0 },
		paddingBlockStart: { default: space.xs, "@media (max-width: 720px)": space.lg },
		paddingInline: { default: space.xl, "@media (max-width: 720px)": space.md },
	},
	title: {
		color: color.ink,
		fontSize: font.sizeHeading,
		fontWeight: font.weightSemibold,
		lineHeight: font.leadingTight,
	},
	section: {
		borderTopColor: color.line,
		borderTopStyle: "solid",
		borderTopWidth: { default: 1, ":first-of-type": 0 },
		display: "grid",
		gap: space.md,
		gridTemplateColumns: {
			default: "280px minmax(0, 560px)",
			"@media (max-width: 860px)": "1fr",
		},
		columnGap: space.xl,
		justifyContent: "center",
		marginTop: { default: space.md, ":first-of-type": 0 },
		paddingBlockEnd: space.lg,
		paddingBlockStart: { default: space.lg, ":first-of-type": 0 },
	},
	sectionTitle: { color: color.ink, fontSize: font.sizeBase, fontWeight: font.weightSemibold },
	fields: { display: "flex", flexDirection: "column", gap: space.md, minWidth: 0 },
	pair: {
		display: "grid",
		gap: space.md,
		gridTemplateColumns: { default: "repeat(2, minmax(0, 1fr))", "@media (max-width: 560px)": "1fr" },
	},
	photo: { alignItems: "flex-start", display: "flex", flexDirection: "column" },
	photoError: { color: color.negative, fontSize: font.sizeSm, marginTop: space.xxs },
	profileActions: { display: "flex", gap: space.xs, justifyContent: "flex-end" },
	profileAction: { flexGrow: { default: 0, "@media (max-width: 560px)": 1 } },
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

const initialProfile = {
	photo: "",
	firstName: "Ada",
	lastName: "Okafor",
	email: "ada.okafor@example.com",
};

const initialPreferences = {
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

type Profile = typeof initialProfile;
type Preferences = typeof initialPreferences;

export const Route = createFileRoute("/_app/settings/")({
	component: SettingsPage,
});

function SettingsPage() {
	const [savedProfile, setSavedProfile] = useState(initialProfile);
	const [profile, setProfile] = useState(initialProfile);
	const [preferences, setPreferences] = useState(initialPreferences);
	const [emailError, setEmailError] = useState<string>();
	const [photoError, setPhotoError] = useState<string>();
	const [passwordOpen, setPasswordOpen] = useState(false);
	const [deleteOpen, setDeleteOpen] = useState(false);
	const [isSaving, startSave] = useTransition();
	const toast = useToast();
	const isMobile = useMediaQuery("(max-width: 720px)");

	const profileChanged = JSON.stringify(profile) !== JSON.stringify(savedProfile);

	const changeProfile = <Key extends keyof Profile>(key: Key, value: Profile[Key]) => {
		setProfile((previous) => ({ ...previous, [key]: value }));
		if (key === "email") setEmailError(undefined);
	};

	const changePreference = <Key extends keyof Preferences>(key: Key, value: Preferences[Key]) =>
		setPreferences((previous) => ({ ...previous, [key]: value }));

	const pickPhoto = (file: File) => {
		if (!["image/png", "image/jpeg"].includes(file.type) || file.size > 2 * 1024 * 1024) {
			setPhotoError("Choose a PNG or JPG up to 2 MB.");
			return;
		}
		setPhotoError(undefined);
		changeProfile("photo", URL.createObjectURL(file));
	};

	const saveProfile = () => {
		if (!/^\S+@\S+\.\S+$/.test(profile.email)) {
			setEmailError("Enter an email like name@example.com");
			return;
		}
		startSave(async () => {
			try {
				await new Promise((resolve) => setTimeout(resolve, 600));
				setSavedProfile(profile);
				toast.add({
					id: "profile",
					type: "success",
					title: "Changes saved",
				});
			} catch {
				toast.add({
					id: "profile",
					type: "error",
					priority: "high",
					title: "Couldn't save your changes",
					description: "Check your connection and try again.",
				});
			}
		});
	};

	const select = (label: string, key: "currency" | "monthStart" | "weekStart" | "dateFormat", options: string[], hint?: string) => (
		<div {...stylex.props(styles.selectField)}>
			<span {...stylex.props(styles.label)}>{label}</span>
			{isMobile ? (
				<MenuDrawer
					title={label}
					trigger={
						<Button
							variant="tertiary"
							size="sm"
							type="button"
							aria-label={label}
							sx={field.drawerTrigger}
						>
							{preferences[key]}
							<ChevronDown size={16} />
						</Button>
					}
				>
					{options.map((option) => (
						<MenuDrawerItem
							key={option}
							selected={option === preferences[key]}
							onClick={() => changePreference(key, option)}
						>
							{option}
						</MenuDrawerItem>
					))}
				</MenuDrawer>
			) : (
				<Select value={preferences[key]} onValueChange={(value) => value && changePreference(key, value)}>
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
			)}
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
			<Toggle checked={preferences[key]} label={title} onChange={(value) => changePreference(key, value)} />
		</div>
	);

	return (
		<>
			<header {...stylex.props(styles.header)}>
				<h1 {...stylex.props(styles.title)}>Settings</h1>
			</header>
			<div {...stylex.props(page.root, page.withoutBottomNav)}>
				<section {...stylex.props(styles.section)}>
					<h2 {...stylex.props(styles.sectionTitle)}>Profile</h2>
					<form
						{...stylex.props(styles.fields)}
						noValidate
						onSubmit={(event) => {
							event.preventDefault();
							if (profileChanged && !isSaving) saveProfile();
						}}
					>
						<div {...stylex.props(styles.photo)}>
							<PhotoPicker initials="AO" photo={profile.photo} onPick={pickPhoto} />
							{photoError && (
								<p {...stylex.props(styles.photoError)} role="alert">
									{photoError}
								</p>
							)}
						</div>
						<div {...stylex.props(styles.pair)}>
							<TextField label="First name" value={profile.firstName} onChange={(value) => changeProfile("firstName", value)} />
							<TextField label="Last name" value={profile.lastName} onChange={(value) => changeProfile("lastName", value)} />
						</div>
						<TextField
							error={emailError}
							hint="We send receipts and weekly summaries here."
							label="Email"
							type="email"
							value={profile.email}
							onChange={(value) => changeProfile("email", value)}
						/>
						{profileChanged && (
							<div {...stylex.props(styles.profileActions)}>
								<Button
									variant="secondary"
									size="sm"
									sx={styles.profileAction}
									type="button"
									disabled={isSaving}
									onClick={() => {
										setProfile(savedProfile);
										setEmailError(undefined);
										setPhotoError(undefined);
									}}
								>
									Discard
								</Button>
								<Button size="sm" sx={styles.profileAction} type="submit" disabled={isSaving}>
									<Check size={16} /> {isSaving ? "Saving…" : "Save changes"}
								</Button>
							</div>
						)}
					</form>
				</section>

				<section {...stylex.props(styles.section)}>
					<h2 {...stylex.props(styles.sectionTitle)}>Preferences</h2>
					<div {...stylex.props(styles.fields)}>
						<ThemeTabs />
						{select("Currency", "currency", currencies)}
						<div {...stylex.props(styles.pair)}>
							{select("Month starts on", "monthStart", monthDays, "Budgets reset on this day.")}
							{select("Week starts on", "weekStart", weekDays)}
						</div>
						{select("Date format", "dateFormat", dateFormats)}
					</div>
				</section>

				<section {...stylex.props(styles.section)}>
					<h2 {...stylex.props(styles.sectionTitle)}>Notifications</h2>
					<div {...stylex.props(styles.rows)}>
						{toggleRow("budgetAlerts", "Budget alerts", "When a category reaches 80% and 100% of its limit.")}
						{toggleRow("upcomingBills", "Upcoming bills", "Two days before a recurring expense is due.")}
						{toggleRow("weeklySummary", "Weekly summary", "Every Monday, by email.")}
						{toggleRow("largeExpenses", "Large expenses", "Any single expense over ₦100,000.")}
					</div>
				</section>

				<section {...stylex.props(styles.section)}>
					<h2 {...stylex.props(styles.sectionTitle)}>Security</h2>
					<div {...stylex.props(styles.rows)}>
						<div {...stylex.props(styles.row)}>
							<span {...stylex.props(styles.rowTitle)}>Password</span>
							<Button variant="tertiary" size="sm" type="button" onClick={() => setPasswordOpen(true)}>
								Change password
							</Button>
						</div>
						{toggleRow("twoStep", "Two-step verification", "A code from your authenticator app when you sign in.")}
						<div {...stylex.props(styles.row)}>
							<div {...stylex.props(styles.rowText)}>
								<span {...stylex.props(styles.rowTitle)}>Signed-in devices</span>
								<span {...stylex.props(styles.hint)}>Chrome on Windows and Ledgerly on iPhone.</span>
							</div>
							<Button variant="tertiary" size="sm" type="button">
								Sign out others
							</Button>
						</div>
					</div>
				</section>

				<section {...stylex.props(styles.section)}>
					<h2 {...stylex.props(styles.sectionTitle)}>Your data</h2>
					<div {...stylex.props(styles.rows)}>
						<div {...stylex.props(styles.row)}>
							<span {...stylex.props(styles.rowTitle)}>Export all expenses</span>
							<Button variant="tertiary" size="sm" type="button">
								<Download size={16} /> Export CSV
							</Button>
						</div>
						<div {...stylex.props(styles.row)}>
							<span {...stylex.props(styles.rowTitle)}>Delete account</span>
							<Button variant="danger" size="sm" type="button" onClick={() => setDeleteOpen(true)}>
								Delete account
							</Button>
						</div>
					</div>
				</section>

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
				<DeleteAccountDialog open={deleteOpen} onOpenChange={setDeleteOpen} onDelete={() => setDeleteOpen(false)} />
			</div>
		</>
	);
}
