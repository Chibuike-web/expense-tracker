<script lang="ts">
	import "./styles/period.css";
	import "./styles/range.css";
	import Calendar from "@lucide/svelte/icons/calendar";
	import ChevronDown from "@lucide/svelte/icons/chevron-down";
	import Check from "@lucide/svelte/icons/check";
	import ChevronRight from "@lucide/svelte/icons/chevron-right";
	import { Select, SelectTrigger, SelectContent, SelectItem, Modal } from "@expensetracker/ui";
	import { MediaQuery } from "svelte/reactivity";
	import Sheet from "./Sheet.svelte";
	import RangeForm from "./RangeForm.svelte";
	import { periods, periodRange, formatRange, type Period, type DateRange } from "./date-ranges";
	const mobile = new MediaQuery("(max-width:720px)");
	let selection = $state<Period | "custom">("this-month");
	let range = $state(periodRange("this-month"));
	let open = $state(false),
		drawer = $state(false);
	function choose(value: string) {
		const period = periods.find((p) => p.value === value);
		if (period) {
			selection = period.value;
			range = periodRange(selection);
			drawer = false;
		} else open = true;
	}
	function apply(next: DateRange) {
		selection = "custom";
		range = next;
		open = false;
		drawer = false;
	}
	$effect(() => {
		if (!mobile.current) drawer = false;
	});
</script>

{#if mobile.current}
	<button
		class="button secondary sm period-trigger"
		aria-label="Reporting period"
		onclick={() => (drawer = true)}
	>
		<Calendar size={16} /><span class="period-triggerValue">{formatRange(range)}</span><ChevronDown
			size={16}
		/>
	</button>
	<Sheet bind:open={drawer} title="Reporting period">
		<div class="period-list">
			{#each periods as p}<button
					class="button ghost sm period-row"
					aria-pressed={selection === p.value}
					onclick={() => choose(p.value)}
				>
					<Calendar size={16} />{p.label}{#if selection === p.value}<span class="period-trailing">
							<Check size={16} />
						</span>{/if}
				</button>{/each}
			<button class="button ghost sm period-row" onclick={() => (open = true)}>
				<Calendar size={16} />Custom date range<span class="period-trailing">
					<ChevronRight size={16} />
				</span>
			</button>
		</div>
		<Sheet bind:open title="Set date range" nested divider>
			<RangeForm initial={range} {apply} mobile />
		</Sheet>
	</Sheet>
{:else}
	<Select
		value={selection}
		onValueChange={(value) => {
			if (value && value !== "custom") choose(String(value));
		}}
	>
		<SelectTrigger class="select-trigger period-trigger" aria-label="Reporting period">
			<Calendar size={16} /><span class="select-value period-triggerValue">
				{formatRange(range)}
			</span><span class="select-chevron"><ChevronDown size={16} /></span>
		</SelectTrigger>
		<SelectContent class="select-content reporting-options" align="start" sideOffset={6}>
			{#each periods as p}<SelectItem class="select-item" value={p.value}>
					<Calendar size={16} /><span class="select-itemText">
						{p.label}
					</span>{#if selection === p.value}<span class="select-indicator">
							<Check size={16} />
						</span>{/if}
				</SelectItem>{/each}
			<SelectItem class="select-item" value="custom" onclick={() => (open = true)}>
				<Calendar size={16} /><span class="select-itemText">Custom date range</span><ChevronRight
					size={16}
				/>
			</SelectItem>
		</SelectContent>
	</Select>
	<Modal bind:open title="Set date range" class="range-content">
		<RangeForm initial={range} {apply} />
	</Modal>
{/if}
