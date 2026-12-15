<script lang="ts">
	import "./styles/add.css";
	import { Modal, Select, SelectContent, SelectItem, SelectTrigger } from "@expensetracker/ui";
	import Banknote from "@lucide/svelte/icons/banknote";
	import Calendar from "@lucide/svelte/icons/calendar";
	import ListFilter from "@lucide/svelte/icons/list-filter";
	import Check from "@lucide/svelte/icons/check";
	import { categories } from "./categories";
	let { open = $bindable() }: { open: boolean } = $props();
	let category = $state("");
	$effect(() => {
		if (!open) {
			category = "";
		}
	});
</script>

<Modal bind:open title="Add an expense" class="add-content" initialFocus="#amount">
	<form class="add-form" onsubmit={(e) => e.preventDefault()}>
		<div class="modal-body add-body">
			<input
				id="amount"
				class="add-bare add-amount"
				aria-label="Amount"
				placeholder="Enter amount"
				inputmode="decimal"
				autocomplete="off"
			/>
			<div class="add-quickAmounts">
				{#each ["₦5,000", "₦10,000", "₦25,000"] as value}
					<button type="button" class="button secondary sm add-quickAmount">
						<Banknote size={16} />{value}
					</button>
				{/each}
			</div>
			<textarea
				class="add-bare add-description"
				aria-label="Description"
				placeholder="Add description..."></textarea>
			<div class="add-pills">
				<Select
					value={category}
					onValueChange={(value) => {
						category = String(value ?? "");
					}}
				>
					<SelectTrigger class="select-trigger add-chip add-pill" aria-label="Category">
						<ListFilter size={16} />{category || "Add category"}
					</SelectTrigger>
					<SelectContent align="start" sideOffset={6} class="select-content add-categoryMenu">
						{#each categories as c}<SelectItem class="select-item" value={c.label}>
								<span class="select-itemText">{c.label}</span>{#if category === c.label}<Check
										size={16}
									/>{/if}
							</SelectItem>{/each}
					</SelectContent>
				</Select>
				<button type="button" class="button add-chip add-pill">
					<Calendar size={16} />Add date
				</button>
			</div>
		</div>
		<footer class="modal-footer add-footer">
			<button class="button sm add-chip" type="button" onclick={() => (open = false)}>
				Cancel
			</button><button class="button primary sm">Create expense</button>
		</footer>
	</form>
</Modal>
