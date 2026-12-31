import { Button, ToastProvider } from "@expensetracker/ui";
import { Link, Outlet, createFileRoute, useLocation } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { MoreVertical, Search, Wallet } from "lucide-react";
import { BottomNav, bottomNavPaths } from "../../components/bottom-nav";
import { MobileMenu } from "../../components/mobile-menu";
import { SearchDrawer } from "../../components/search-command";
import { Sidebar } from "../../components/sidebar";
import { color, font, layer, radius, size, space } from "../../tokens.stylex";

const styles = stylex.create({
	window: {
		backgroundColor: color.surface,
		display: { default: "flex", "@media (max-width: 720px)": "block" },
		height: { default: "100vh", "@media (max-width: 720px)": "auto" },
		overflow: { default: "hidden", "@media (max-width: 720px)": "visible" },
	},
	mainColumn: {
		display: "flex",
		flex: 1,
		flexDirection: "column",
		minHeight: { default: null, "@media (max-width: 720px)": "100dvh" },
		minWidth: 0,
		overflowY: { default: "auto", "@media (max-width: 720px)": "visible" },
	},
	main: { containerType: "inline-size", display: "flex", flex: 1, flexDirection: "column" },
	mobileTopbar: {
		alignItems: "center",
		backgroundColor: color.surface,
		borderBottomColor: color.line,
		borderBottomStyle: "solid",
		borderBottomWidth: 1,
		display: { default: "none", "@media (max-width: 720px)": "flex" },
		justifyContent: "space-between",
		minHeight: 52,
		paddingInline: space.md,
		position: "sticky",
		top: 0,
		zIndex: layer.bar,
	},
	mobileBrand: {
		alignItems: "center",
		borderRadius: radius.md,
		display: "flex",
		fontSize: font.sizeLg,
		fontWeight: font.weightSemibold,
		gap: space.xs,
	},
	brandMark: {
		alignItems: "center",
		backgroundColor: color.sidebarLogo,
		borderRadius: radius.sm,
		color: color.onAccent,
		display: "inline-flex",
		flexShrink: 0,
		height: size.controlXs,
		justifyContent: "center",
		width: size.controlXs,
	},
	mobileActions: { alignItems: "center", display: "flex", gap: space.xxs },
	mobileMenu: {
		alignItems: "center",
		backgroundColor: "transparent",
		color: color.inkSoft,
		cursor: "pointer",
		display: "inline-flex",
		justifyContent: "center",
		transition: "none",
	},
});

export const Route = createFileRoute("/_app")({
	component: AppLayout,
});

function AppLayout() {
	const pathname = useLocation({ select: (location) => location.pathname });
	const hasBottomNav = bottomNavPaths.includes(pathname);

	return (
		<div {...stylex.props(styles.window)}>
			<Sidebar />
			<div {...stylex.props(styles.mainColumn)}>
				<header {...stylex.props(styles.mobileTopbar)}>
					<Link {...stylex.props(styles.mobileBrand)} to="/dashboard">
						<span {...stylex.props(styles.brandMark)}>
							<Wallet size={16} />
						</span>
						Ledgerly
					</Link>
					<div {...stylex.props(styles.mobileActions)}>
						<SearchDrawer
							trigger={
								<Button
									variant="ghost"
									size="icon"
									sx={styles.mobileMenu}
									aria-label="Search"
									type="button"
								>
									<Search size={18} />
								</Button>
							}
						/>
						<MobileMenu
							trigger={
								<Button
									variant="ghost"
									size="icon"
									sx={styles.mobileMenu}
									aria-label="Open menu"
									type="button"
								>
									<MoreVertical size={18} />
								</Button>
							}
						/>
					</div>
				</header>
				<main {...stylex.props(styles.main)}>
					<ToastProvider aboveBottomNav={hasBottomNav}>
						<Outlet />
					</ToastProvider>
				</main>
			</div>
			{hasBottomNav && <BottomNav />}
		</div>
	);
}
