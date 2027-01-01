import { Outlet, createFileRoute } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import darkArt from "../../assets/auth-dark.svg";
import lightArt from "../../assets/auth-light.svg";
import { useMediaQuery } from "../../hooks/use-media-query";
import { useTheme } from "../../hooks/use-theme";
import { space } from "../../tokens.stylex";

const styles = stylex.create({
	page: {
		alignItems: "center",
		backgroundColor: "light-dark(#fff, #0b3591)",
		display: "flex",
		justifyContent: "center",
		minHeight: "100dvh",
		padding: space.md,
		position: "relative",
	},
	art: { height: "100%", inset: 0, objectFit: "cover", position: "absolute", width: "100%" },
});

export const Route = createFileRoute("/_auth")({
	component: AuthLayout,
});

function AuthLayout() {
	const theme = useTheme();
	const systemIsDark = useMediaQuery("(prefers-color-scheme: dark)");
	const isDark = theme === "dark" || (theme === "system" && systemIsDark);

	return (
		<main {...stylex.props(styles.page)}>
			<img {...stylex.props(styles.art)} alt="" src={isDark ? darkArt : lightArt} />
			<Outlet />
		</main>
	);
}
