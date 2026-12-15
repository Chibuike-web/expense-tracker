<script lang="ts">
	import "@fontsource-variable/inter";
	import "../styles.css";
	import "../lib/styles/controls.css";
	import "../lib/styles/shared.css";
	import "../lib/styles/shell.css";
	import { QueryClient, QueryClientProvider } from "@tanstack/svelte-query";

	import { afterNavigate } from "$app/navigation";
	import Navigation from "../lib/Navigation.svelte";
	let { children } = $props();
	const client = new QueryClient({
		defaultOptions: { queries: { enabled: !import.meta.env.SSR } },
	});
	let column: HTMLDivElement;
	afterNavigate(({ from, to }) => {
		if (from?.url.pathname !== to?.url.pathname) column?.scrollTo(0, 0);
	});
</script>

<svelte:head><title>Expense Tracker</title></svelte:head>
<QueryClientProvider {client}>
	<div class="shell-window">
		<Navigation />
		<div bind:this={column} class="shell-mainColumn">
			<main class="shell-main">{@render children()}</main>
		</div>
	</div>
</QueryClientProvider>
