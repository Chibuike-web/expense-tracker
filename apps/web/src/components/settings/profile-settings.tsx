import { Button, useToast } from "@expensetracker/ui";
import * as stylex from "@stylexjs/stylex";
import { useState } from "react";
import { useRequest } from "../../hooks/use-request";
import { color, font, space } from "../../tokens.stylex";
import { Collapse } from "../collapse";
import { FormFields } from "../form-fields";
import { PhotoPicker } from "../photo-picker";
import { StatusButton } from "../status-button";
import { TextField } from "../text-field";
import { type Profile, useSettings } from "./settings-provider";

const styles = stylex.create({
	form: { display: "flex", flexDirection: "column", gap: space.md, minWidth: 0 },
	pair: {
		display: "grid",
		gap: space.md,
		gridTemplateColumns: { default: "repeat(2, minmax(0, 1fr))", "@media (max-width: 560px)": "1fr" },
	},
	photo: { alignItems: "flex-start", display: "flex", flexDirection: "column" },
	photoError: { color: color.negative, fontSize: font.sizeSm, paddingBlockStart: space.xxs },
	actions: { display: "flex", gap: space.xs, justifyContent: "flex-end" },
	action: { flexGrow: { default: 0, "@media (max-width: 560px)": 1 } },
});

export function ProfileSettings() {
	const { savedProfile, setSavedProfile } = useSettings();
	const [profile, setProfile] = useState(savedProfile);
	const [emailError, setEmailError] = useState<string>();
	const [photoError, setPhotoError] = useState<string>();
	const toast = useToast();
	const { status, send } = useRequest({
		onError: () =>
			toast.add({
				id: "profile",
				type: "error",
				priority: "high",
				title: "Couldn't save your changes",
				description: "Check your connection and try again.",
			}),
	});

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
		send(() => setSavedProfile(profile));
	};

	return (
		<form
			{...stylex.props(styles.form)}
			noValidate
			onSubmit={(event) => {
				event.preventDefault();
				if (profileChanged) saveProfile();
			}}
		>
			<FormFields disabled={status === "working"}>
				<div {...stylex.props(styles.photo)}>
					<PhotoPicker initials="AO" photo={profile.photo} onPick={pickPhoto} />
					<Collapse>
						{photoError && (
							<p {...stylex.props(styles.photoError)} role="alert">
								{photoError}
							</p>
						)}
					</Collapse>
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
			</FormFields>
			{(profileChanged || status !== "idle") && (
				<div {...stylex.props(styles.actions)}>
					<Button
						variant="secondary"
						size="sm"
						sx={styles.action}
						type="button"
						disabled={status === "working" || !profileChanged}
						onClick={() => {
							setProfile(savedProfile);
							setEmailError(undefined);
							setPhotoError(undefined);
						}}
					>
						Discard
					</Button>
					<StatusButton done="Saved" status={status} sx={styles.action} type="submit" working="Saving…">
						Save changes
					</StatusButton>
				</div>
			)}
		</form>
	);
}
