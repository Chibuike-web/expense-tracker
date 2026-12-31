import { Button, useToast } from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { Check } from "lucide-react";
import { useState, useTransition } from "react";
import { color, font, space } from "../../tokens.stylex";
import { PhotoPicker } from "../photo-picker";
import { TextField } from "../text-field";
import { type Profile, useSettings } from "./settings-provider";

const styles = stylex.create({
	fields: { display: "flex", flexDirection: "column", gap: space.md, minWidth: 0 },
	pair: {
		display: "grid",
		gap: space.md,
		gridTemplateColumns: { default: "repeat(2, minmax(0, 1fr))", "@media (max-width: 560px)": "1fr" },
	},
	photo: { alignItems: "flex-start", display: "flex", flexDirection: "column" },
	photoError: { color: color.negative, fontSize: font.sizeSm, marginTop: space.xxs },
	actions: { display: "flex", gap: space.xs, justifyContent: "flex-end" },
	action: { flexGrow: { default: 0, "@media (max-width: 560px)": 1 } },
});

export function ProfileSettings() {
	const { savedProfile, setSavedProfile } = useSettings();
	const [profile, setProfile] = useState(savedProfile);
	const [emailError, setEmailError] = useState<string>();
	const [photoError, setPhotoError] = useState<string>();
	const [isSaving, startSave] = useTransition();
	const toast = useToast();

	const profileChanged = JSON.stringify(profile) !== JSON.stringify(savedProfile);

	const changeProfile = <Key extends keyof Profile>(key: Key, value: Profile[Key]) => {
		setProfile((previous) => ({ ...previous, [key]: value }));
		if (key === "email") setEmailError(undefined);
	};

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

	return (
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
				<div {...stylex.props(styles.actions)}>
					<Button
						variant="secondary"
						size="sm"
						sx={styles.action}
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
					<Button size="sm" sx={styles.action} type="submit" disabled={isSaving}>
						<Check size={16} /> {isSaving ? "Saving…" : "Save changes"}
					</Button>
				</div>
			)}
		</form>
	);
}
