<script lang="ts">
	import "./styles/mobile.css";
	import Sheet from "./Sheet.svelte";
	import CategoryForm from "./CategoryForm.svelte";
	import { categories } from "./categories";
	import Bell from "@lucide/svelte/icons/bell";
	import ListFilter from "@lucide/svelte/icons/list-filter";
	import ChevronRight from "@lucide/svelte/icons/chevron-right";
	import UserRound from "@lucide/svelte/icons/user-round";
	import CircleQuestionMark from "@lucide/svelte/icons/circle-question-mark";
	import LogOut from "@lucide/svelte/icons/log-out";
	import Plus from "@lucide/svelte/icons/plus";

	import { tick } from "svelte";
	let { open = $bindable() }: { open: boolean } = $props();
	const views = ["Menu", "Categories", "New category"] as const;
	type View = (typeof views)[number];
	let view = $state<View>("Menu"),
		heights = $state<number[]>([]);
	let current = $derived(views.indexOf(view));
	$effect(() => {
		if (open) {
			view = "Menu";
			heights = [];
		}
	});
	async function go(next: View, focus: string) {
		view = next;
		await tick();
		document.querySelector<HTMLElement>(focus)?.focus();
	}
	function back() {
		if (view === "New category") go("Categories", "#add-category");
		else go("Menu", "#categories");
	}
</script>

<Sheet bind:open title={view} back={view === "Menu" ? undefined : back}>
	<div class="views" style:height={heights[current] ? heights[current] + "px" : "auto"}>
		{#each views as panel, i}
			<div
				class="slide"
				inert={i !== current}
				bind:offsetHeight={heights[i]}
				style:translate={(i - current) * 110 + "%"}
			>
				{#if panel === "Menu"}
					<div class="mobile-body">
						<a href="/inbox" class="button ghost sm mobile-row" onclick={() => (open = false)}>
							<Bell size={16} />Inbox <span class="mobile-trailing">3</span>
						</a>
						<button
							id="categories"
							class="button ghost sm mobile-row"
							onclick={() => go("Categories", "[aria-label=Back]")}
						>
							<ListFilter size={16} />Categories<span class="mobile-trailing">
								<ChevronRight size={16} />
							</span>
						</button>
						<div class="mobile-divider"></div>
						<button class="button ghost sm mobile-row"><UserRound size={16} />Profile</button>
						<button class="button ghost sm mobile-row"><CircleQuestionMark size={16} />Help</button>
						<button class="button ghost sm mobile-row mobile-rowDanger">
							<LogOut size={16} />Sign out
						</button>
						<div class="mobile-identity">
							<span class="mobile-avatar">CM</span><span class="mobile-identityText">
								<span class="mobile-name">Chibuike Maduabuchi</span><span class="mobile-email">
									chibuikemaduabuchi2023@gmail.com
								</span>
							</span>
						</div>
					</div>
				{:else if panel === "Categories"}
					<div class="mobile-body">
						{#each categories as c}<button class="button ghost sm mobile-row">
								<span class="mobile-icon">
									<span class="mobile-dot {c.dot}"></span>
								</span>{c.label}<span class="mobile-trailing">{c.count}</span>
							</button>{/each}
						<button
							id="add-category"
							class="button ghost sm mobile-addButton"
							onclick={() => go("New category", "#category-name")}
						>
							<Plus size={16} />Add new category
						</button>
					</div>
				{:else}{#key open}<CategoryForm cancel={back} />{/key}{/if}
			</div>{/each}
	</div>
</Sheet>

<style>
	.views {
		overflow: clip;
		position: relative;
		transition: height 250ms cubic-bezier(0.2, 0, 0, 1);
	}
	.slide {
		width: 100%;
		transition:
			translate 0.5s cubic-bezier(0.2, 0, 0, 1),
			opacity 0.5s ease;
	}
	.slide[inert] {
		position: absolute;
		top: 0;
		opacity: 0;
	}
</style>
