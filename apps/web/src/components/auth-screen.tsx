import * as stylex from "@stylexjs/stylex";
import { Wallet } from "lucide-react";
import type { ReactNode } from "react";
import { color, font, radius, size, space } from "../tokens.stylex";

const styles = stylex.create({
	card: {
		backgroundColor: color.surfaceSunken,
		borderColor: color.line,
		borderRadius: radius.xxl,
		borderStyle: "solid",
		borderWidth: 1,
		boxShadow: "0 24px 64px -16px rgb(15 40 90 / 18%), 0 2px 6px rgb(15 40 90 / 5%)",
		color: color.ink,
		maxWidth: 408,
		overflow: "hidden",
		position: "relative",
		width: "100%",
	},
	main: {
		backgroundColor: color.surface,
		borderRadius: radius.xxl,
		paddingBlockEnd: { default: 28, "@media (max-width: 720px)": space.xl },
		paddingBlockStart: { default: space.xxl, "@media (max-width: 720px)": 28 },
		paddingInline: { default: space.xxl, "@media (max-width: 720px)": space.lg },
	},
	mainWithFoot: { boxShadow: `0 1px 0 ${color.line}` },
	logo: {
		alignItems: "center",
		backgroundColor: color.sidebarLogo,
		borderRadius: radius.lg,
		color: color.onAccent,
		display: "flex",
		height: size.controlXxl,
		justifyContent: "center",
		marginBlockEnd: space.md,
		marginInline: "auto",
		width: size.controlXxl,
	},
	title: {
		fontSize: font.sizeXl,
		fontWeight: font.weightSemibold,
		lineHeight: "28px",
		textAlign: "center",
	},
	text: {
		color: color.inkSoft,
		lineHeight: font.lineLg,
		marginBlockEnd: space.xl,
		marginBlockStart: space.xxs,
		overflowWrap: "anywhere",
		textAlign: "center",
		textWrap: "balance",
	},
	foot: {
		color: color.inkSoft,
		lineHeight: font.lineLg,
		paddingBlock: space.md,
		paddingInline: space.xl,
		textAlign: "center",
	},
	form: { display: "flex", flexDirection: "column", gap: space.md },
});

type AuthScreenProps = {
	title: string;
	text: string;
	children: ReactNode;
	foot?: ReactNode;
};

export function AuthScreen({ title, text, children, foot }: AuthScreenProps) {
	return (
		<div {...stylex.props(styles.card)}>
			<div {...stylex.props(styles.main, Boolean(foot) && styles.mainWithFoot)}>
				<div {...stylex.props(styles.logo)}>
					<Wallet size={22} />
				</div>
				<h1 {...stylex.props(styles.title)}>{title}</h1>
				<p {...stylex.props(styles.text)}>{text}</p>
				{children}
			</div>
			{foot && <div {...stylex.props(styles.foot)}>{foot}</div>}
		</div>
	);
}

type AuthFormProps = {
	onSubmit: () => void;
	children: ReactNode;
};

export function AuthForm({ onSubmit, children }: AuthFormProps) {
	return (
		<form
			{...stylex.props(styles.form)}
			noValidate
			onSubmit={(event) => {
				event.preventDefault();
				onSubmit();
			}}
		>
			{children}
		</form>
	);
}
