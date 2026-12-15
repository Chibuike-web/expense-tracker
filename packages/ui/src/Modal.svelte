<script lang="ts">
	import type { Snippet } from "svelte";
	import {
		Dialog,
		DialogContent,
		DialogTitle,
		DialogBackdrop,
		DialogClose,
	} from "@ui-sdk/svelte/dialog";
	let {
		open = $bindable(),
		title,
		children,
		initialFocus,
		class: className = "",
	}: {
		open: boolean;
		title: string;
		children: Snippet;
		initialFocus?: string;
		class?: string;
	} = $props();
</script>

<Dialog bind:open>
	<DialogBackdrop class="modal-backdrop" />
	<DialogContent {initialFocus} class="modal-content {className}">
		<header class="modal-header">
			<DialogTitle class="modal-title">{title}</DialogTitle><DialogClose
				class="button ghost iconSm modal-close"
				aria-label="Close"
			>
				<svg
					width="14"
					height="14"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					aria-hidden="true"
				>
					<path d="M18 6 6 18" /><path d="m6 6 12 12" />
				</svg>
			</DialogClose>
		</header>
		{@render children()}
	</DialogContent>
</Dialog>
