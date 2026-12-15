<script lang="ts">
	import type { Snippet } from "svelte";
	import {
		Drawer,
		DrawerContent,
		DrawerBackdrop,
		DrawerTitle,
		DrawerClose,
	} from "@expensetracker/ui";
	import X from "@lucide/svelte/icons/x";
	import ChevronLeft from "@lucide/svelte/icons/chevron-left";
	let {
		open = $bindable(),
		title,
		children,
		back,
		nested = false,
		search = false,
		divider = false,
	}: {
		open: boolean;
		title: string;
		children: Snippet;
		back?: () => void;
		nested?: boolean;
		search?: boolean;
		divider?: boolean;
	} = $props();
</script>

<Drawer bind:open>
	<DrawerBackdrop class={nested ? "drawer-backdrop transparent" : "drawer-backdrop"} />
	<DrawerContent
		class={search ? "drawer-panel drawer-search" : "drawer-panel"}
		aria-label={title}
		initialFocus={search ? "#command" : undefined}
	>
		<div class="grip" aria-hidden="true"></div>
		{#if !search}
			<div class="sheet-header sheet-drawerHeader" class:sheet-headerDivider={divider}>
				{#if back}<button
						class="button ghost iconSm sheet-iconButton sheet-iconStart mobile-enter"
						aria-label="Back"
						onclick={back}
					>
						<ChevronLeft size={14} />
					</button>{/if}
				{#key title}<DrawerTitle class="sheet-title mobile-enter">{title}</DrawerTitle>{/key}
				<DrawerClose aria-label="Close" class="button ghost iconSm sheet-iconButton sheet-iconEnd">
					<X size={14} />
				</DrawerClose>
			</div>{/if}
		{@render children()}
	</DrawerContent>
</Drawer>

<style>
	:global(.drawer-backdrop) {
		position: fixed;
		inset: 0;
		z-index: 40;
		background: var(--color-overlay);
	}
	:global(.drawer-panel) {
		width: calc(100vw - 32px);
		max-height: calc(100dvh - 32px);
		margin: 0 auto max(16px, env(safe-area-inset-bottom));
		background: white;
		border-radius: 24px;
		border: 1px solid var(--color-line);
		box-shadow: var(--shadow-window);
		overflow: auto;
		overscroll-behavior: contain;
		color: var(--color-ink);
		outline: none;
		z-index: 50;
	}
	:global(.drawer-search) {
		height: calc(100dvh - 32px);
	}
	:global(.drawer-backdrop.transparent) {
		background: transparent;
	}
	.grip {
		padding: 8px 0 4px;
		cursor: grab;
		touch-action: none;
	}
	.grip:before {
		content: "";
		display: block;
		margin: auto;
		background: var(--color-line-strong);
		height: 4px;
		width: 36px;
		border-radius: 999px;
	}
</style>
