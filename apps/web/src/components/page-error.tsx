import { useLocation } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { RotateCw } from "lucide-react";
import { useState } from "react";
import { color, font, size, space } from "../tokens.stylex";
import { page } from "../ui-styles";
import { EmptyState } from "./empty-state";
import { StatusButton } from "./status-button";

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
});

const pages = [
	{ path: "/dashboard", title: "Overview", message: "Couldn't load your overview" },
	{ path: "/inbox", title: "Inbox", message: "Couldn't load your inbox" },
	{ path: "/expenses", title: "Expenses", message: "Couldn't load your expenses" },
	{ path: "/recurring", title: "Recurring", message: "Couldn't load your recurring expenses" },
	{ path: "/reports", title: "Reports", message: "Couldn't load your reports" },
	{ path: "/budgets", title: "Budgets", message: "Couldn't load your budgets" },
];

export function PageError() {
	const pathname = useLocation({ select: (location) => location.pathname });
	const [isReloading, setIsReloading] = useState(false);
	const currentPage = pages.find(({ path }) => path === pathname);

	return (
		<>
			{currentPage && (
				<header {...stylex.props(styles.header)}>
					<h1 {...stylex.props(styles.title)}>{currentPage.title}</h1>
				</header>
			)}
			<div {...stylex.props(page.root, page.fill)} role="alert">
				<EmptyState
					illustration="unplugged"
					title={currentPage?.message ?? "Couldn't load this page"}
					copy="Check your connection and try again."
					action={
						// The router never retries page code that failed to download, so a full reload is needed.
						<StatusButton
							done="Loaded"
							status={isReloading ? "working" : "idle"}
							type="button"
							variant="tertiary"
							working="Trying again…"
							onClick={() => {
								setIsReloading(true);
								window.location.reload();
							}}
						>
							<RotateCw size={16} /> Try again
						</StatusButton>
					}
				/>
			</div>
		</>
	);
}
