<script lang="ts">
	import "./styles/search.css";
	import { Dialog, DialogContent, DialogBackdrop } from "@expensetracker/ui";
	import Sheet from "./Sheet.svelte";
	import { MediaQuery } from "svelte/reactivity";

	import Search from "@lucide/svelte/icons/search";
	import ArrowRight from "@lucide/svelte/icons/arrow-right";
	import Plus from "@lucide/svelte/icons/plus";
	import X from "@lucide/svelte/icons/x";
	import ArrowDown from "@lucide/svelte/icons/arrow-down";
	import ArrowUp from "@lucide/svelte/icons/arrow-up";
	import CornerDownLeft from "@lucide/svelte/icons/corner-down-left";
	import { goto } from "$app/navigation";
	const mobile = new MediaQuery("(max-width:720px)");
	let { open, onChange }: { open: boolean; onChange: (value: boolean) => void } = $props();
	const actions = [
		{ label: "Expenses", description: "Review and add your entries", path: "/expenses?page=1" },
		{ label: "Reports", description: "See where your money goes", path: "/reports" },
		{ label: "Budgets", description: "Set monthly spending limits", path: "/budgets" },
		{ label: "Set a budget", description: "Cap spending for a category", path: "/budgets" },
	];
	let query = $state(""),
		index = $state(0);
	let matches = $derived(
		actions.filter((a) => a.label.toLowerCase().includes(query.trim().toLowerCase())),
	);
	$effect(() => {
		if (!open) {
			query = "";
			index = 0;
		}
	});
	function key(e: KeyboardEvent) {
		if (!matches.length) return;
		if (e.key === "Enter") {
			e.preventDefault();
			goto(matches[index].path);
		}
		if (e.key === "ArrowDown" || e.key === "ArrowUp") {
			e.preventDefault();
			index = (index + (e.key === "ArrowDown" ? 1 : -1) + matches.length) % matches.length;
		}
	}
</script>

{#if mobile.current}<Sheet title="Search" search bind:open={() => open, onChange}>
		{@render panel()}
	</Sheet>{:else}<Dialog
		{open}
		onOpenChange={(value, details) => {
			details.cancel();
			onChange(value);
		}}
	>
		<DialogBackdrop class="search-backdrop" />
		<DialogContent class="search-popup search-surface" initialFocus="#command" aria-label="Search">
			{@render panel()}
		</DialogContent>
	</Dialog>{/if}
{#snippet panel()}<div class="search-inputRow" class:sheet-drawerHeader={mobile.current}>
		<span class="search-searchIcon"><Search size={16} /></span>
		<div class="search-inputField">
			<input
				id="command"
				class="search-input"
				role="combobox"
				aria-label="Search"
				aria-expanded="true"
				aria-controls="results"
				aria-activedescendant={matches.length ? "result-" + index : undefined}
				bind:value={query}
				oninput={() => (index = 0)}
				onkeydown={key}
			/>
			{#if !query}<span class="search-placeholder">Search....</span>{/if}
		</div>
		{#if query}<button
				class="button ghost sm search-clear"
				aria-label="Clear"
				onclick={() => {
					query = "";
					index = 0;
					document.getElementById("command")?.focus();
				}}
			>
				Clear
			</button>{/if}
		<button
			class="button ghost iconSm search-close"
			aria-label="Close search"
			onclick={() => onChange(false)}
		>
			<X size={16} />
		</button>
	</div>
	<div class="search-list search-reveal" id="results" role="listbox" aria-label="Commands">
		{#each matches as item, i}
			{@const quick = item === actions[3]}
			{#if i === 0 || quick}<div class="search-groupLabel" class:second={i > 0} role="presentation">
					{quick ? "Quick actions" : "Go to"}
				</div>{/if}
			<button
				class="search-item"
				id="result-{i}"
				role="option"
				aria-selected={index === i}
				tabindex="-1"
				onpointermove={() => (index = i)}
				onclick={() => {
					goto(item.path);
				}}
			>
				{#if quick}<Plus size={16} />{:else}<ArrowRight size={16} />{/if}
				<span class="search-itemText">
					{item.label}<span class="search-description">{item.description}</span>
				</span>
			</button>
		{:else}<p class="search-empty">No matches found</p>{/each}
	</div>
	<footer class="search-footer search-reveal">
		<span class="search-hint">
			<kbd class="search-key"><ArrowDown size={14} /></kbd><kbd class="search-key">
				<ArrowUp size={14} />
			</kbd>Navigate
		</span><span class="search-hints">
			<span class="search-hint">
				<kbd class="search-key"><CornerDownLeft size={14} /></kbd>Select
			</span><span class="search-hint"><kbd class="search-key">esc</kbd>Close</span>
		</span>
	</footer>{/snippet}

<style>
	.search-item {
		width: 100%;
	}
	.second {
		margin-top: 8px;
	}
	.search-input {
		color: var(--color-ink);
		padding: 0;
		border: none;
		outline: none;
		min-width: 0;
		background: transparent;
	}
	.search-item {
		text-align: left;
	}
	.search-item[aria-selected="true"] {
		background: var(--color-surface-muted);
	}
	.search-groupLabel {
		color: var(--color-ink-faint);
		font-size: 14px;
	}
	:global(.search-surface) {
		border-radius: 20px;
		max-height: calc(100dvh - 64px);
		overflow-y: auto;
	}
	@media (min-width: 721px) {
		:global(.search-surface) {
			view-transition-name: search-surface;
		}
		.search-searchIcon {
			view-transition-name: search-icon;
		}
		.search-placeholder {
			view-transition-name: search-label;
		}
	}
	.search-inputRow.sheet-drawerHeader {
		height: 36px;
	}
</style>
