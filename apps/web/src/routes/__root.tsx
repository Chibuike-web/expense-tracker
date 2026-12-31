import { Outlet, createRootRouteWithContext } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { NotFound } from "../components/not-found";
import type { RouterContext } from "../router-context";

const styles = stylex.create({
	notFound: { display: "flex", minHeight: "100dvh" },
});

export const Route = createRootRouteWithContext<RouterContext>()({
	component: Outlet,
	notFoundComponent: () => (
		<main {...stylex.props(styles.notFound)}>
			<NotFound />
		</main>
	),
});
