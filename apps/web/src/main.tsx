import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Agentation } from "agentation";
import { NotFound } from "./components/not-found";
import { PageError } from "./components/page-error";
import { routeTree } from "./routeTree.gen";
import "@fontsource-variable/inter";
import "./styles.css";
import "virtual:stylex:css-only";

const queryClient = new QueryClient({
	defaultOptions: {
		queries: { staleTime: 30_000, retry: 1 },
	},
});

const router = createRouter({
	routeTree,
	context: { queryClient },
	defaultErrorComponent: PageError,
	defaultNotFoundComponent: NotFound,
	defaultPreload: "intent",
});

declare module "@tanstack/react-router" {
	interface Register {
		router: typeof router;
	}
}

const rootElement = document.getElementById("root");

if (!rootElement) {
	throw new Error("Root element was not found");
}

// A top-level await here stops the built app: page chunks import this file and wait for it to finish.
void router.load().then(() => {
	createRoot(rootElement).render(
		<StrictMode>
			<QueryClientProvider client={queryClient}>
				<RouterProvider router={router} />
				{import.meta.env.DEV && <Agentation />}
			</QueryClientProvider>
		</StrictMode>,
	);
});
