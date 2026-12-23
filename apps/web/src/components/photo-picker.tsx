import * as stylex from "@stylexjs/stylex";
import { Camera } from "lucide-react";
import { color, font, radius } from "../tokens.stylex";

const styles = stylex.create({
	picker: {
		alignItems: "center",
		backgroundColor: color.accentSoft,
		borderRadius: radius.full,
		color: color.accentInk,
		cursor: "pointer",
		display: "inline-flex",
		flex: "none",
		fontSize: font.sizeLg,
		fontWeight: font.weightSemibold,
		height: 56,
		justifyContent: "center",
		outlineColor: color.focusOutline,
		outlineOffset: 2,
		outlineStyle: { default: "none", ":has(:focus-visible)": "solid" },
		outlineWidth: 2,
		position: "relative",
		width: 56,
	},
	input: { height: 1, opacity: 0, position: "absolute", width: 1 },
	photo: { borderRadius: radius.full, height: "100%", objectFit: "cover", width: "100%" },
	badge: {
		alignItems: "center",
		backgroundColor: color.surface,
		borderColor: color.line,
		borderRadius: radius.full,
		borderStyle: "solid",
		borderWidth: 1,
		bottom: -4,
		color: color.inkSoft,
		display: "inline-flex",
		height: 24,
		justifyContent: "center",
		position: "absolute",
		right: -4,
		width: 24,
	},
});

type PhotoPickerProps = {
	initials: string;
	photo: string;
	onPick: (file: File) => void;
};

export function PhotoPicker({ initials, photo, onPick }: PhotoPickerProps) {
	return (
		<label {...stylex.props(styles.picker)}>
			<input
				{...stylex.props(styles.input)}
				accept="image/png,image/jpeg"
				aria-label={photo ? "Change profile photo" : "Add profile photo"}
				type="file"
				onChange={(event) => {
					const file = event.target.files?.[0];
					if (file) onPick(file);
					event.target.value = "";
				}}
			/>
			{photo ? <img {...stylex.props(styles.photo)} alt="" src={photo} /> : initials}
			<span {...stylex.props(styles.badge)}>
				<Camera size={14} />
			</span>
		</label>
	);
}
