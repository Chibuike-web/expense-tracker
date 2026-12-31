import { Outlet, createFileRoute, useLocation } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { DataSettings } from "../../../components/settings/data-settings";
import { GeneralSettings } from "../../../components/settings/general-settings";
import { NotificationSettings } from "../../../components/settings/notification-settings";
import { ProfileSettings } from "../../../components/settings/profile-settings";
import { SecuritySettings } from "../../../components/settings/security-settings";
import { SettingsProvider } from "../../../components/settings/settings-provider";
import { useMediaQuery } from "../../../hooks/use-media-query";
import { settingsPages } from "../../../settings-pages";
import { page } from "../../../ui-styles";
import { color, font, size, space } from "../../../tokens.stylex";

const styles = stylex.create({
	header: {
		alignItems: "center",
		borderBottomColor: color.line,
		borderBottomStyle: "solid",
		borderBottomWidth: 1,
		boxSizing: "content-box",
		display: "flex",
		minHeight: size.controlLg,
		paddingBlock: space.xs,
		paddingInline: space.xl,
	},
	title: {
		color: color.ink,
		fontSize: font.sizeHeading,
		fontWeight: font.weightSemibold,
		lineHeight: font.leadingTight,
	},
	section: {
		display: "flex",
		flexDirection: "column",
		gap: space.sm,
		marginInline: "auto",
		marginTop: { default: space.xxl, ":first-of-type": 0 },
		maxWidth: 720,
	},
	sectionTitle: { color: color.ink, fontSize: font.sizeLg, fontWeight: font.weightSemibold },
});

const phoneSections = [
	{ title: "Profile", Content: ProfileSettings },
	{ title: "General", Content: GeneralSettings },
	{ title: "Notifications", Content: NotificationSettings },
	{ title: "Security", Content: SecuritySettings },
	{ title: "Your data", Content: DataSettings },
];

export const Route = createFileRoute("/_app/settings")({
	component: SettingsLayout,
});

function SettingsLayout() {
	const pathname = useLocation({ select: (location) => location.pathname });
	const isMobile = useMediaQuery("(max-width: 720px)");
	const currentPage = settingsPages.find((settingsPage) => settingsPage.link.to === pathname);

	return (
		<SettingsProvider>
			{!isMobile && (
				<header {...stylex.props(styles.header)}>
					<h1 {...stylex.props(styles.title)}>{currentPage?.label}</h1>
				</header>
			)}
			<div {...stylex.props(page.root, page.withoutBottomNav)}>
				{isMobile ? (
					phoneSections.map(({ title, Content }) => (
						<section {...stylex.props(styles.section)} key={title}>
							<h2 {...stylex.props(styles.sectionTitle)}>{title}</h2>
							<Content />
						</section>
					))
				) : (
					<section {...stylex.props(styles.section)}>
						<Outlet />
					</section>
				)}
			</div>
		</SettingsProvider>
	);
}
