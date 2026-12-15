<script lang="ts">
	import "./styles/cal.css";
	import {
		format,
		eachDayOfInterval,
		startOfWeek,
		endOfWeek,
		endOfMonth,
		isSameDay,
		isSameMonth,
	} from "date-fns";
	import ChevronLeft from "@lucide/svelte/icons/chevron-left";
	import ChevronRight from "@lucide/svelte/icons/chevron-right";
	import ChevronsUpDown from "@lucide/svelte/icons/chevrons-up-down";
	import Check from "@lucide/svelte/icons/check";
	import { Select, SelectTrigger, SelectContent, SelectItem } from "@expensetracker/ui";
	import { untrack } from "svelte";
	import { parseDateInput, dateInputFormat, type DateRange } from "./date-ranges";
	let {
		initial,
		apply,
		mobile = false,
	}: { initial: DateRange; apply: (range: DateRange) => void; mobile?: boolean } = $props();
	const start = untrack(() => initial);
	const year = start.from.getFullYear();
	const months = Array.from({ length: 12 }, (_, i) => new Date(year, i, 1));
	let month = $state(start.from.getMonth()),
		hover = $state<Date | null>(null);
	let first = $derived(Math.min(month, mobile ? 11 : 10));
	let values = $state([format(start.from, dateInputFormat), format(start.to, dateInputFormat)]);
	let from = $derived(parseDateInput(values[0])),
		to = $derived(parseDateInput(values[1]));
	let reversed = $derived(!!(from && to && to < from));
	let end = $derived(to ?? hover);
	function select(day: Date) {
		if (!from || to) values = [format(day, dateInputFormat), ""];
		else
			values = [
				format(day < from ? day : from, dateInputFormat),
				format(day < from ? from : day, dateInputFormat),
			];
	}
	function showMonth(value: string) {
		const date = parseDateInput(value);
		if (date?.getFullYear() === year) month = date.getMonth();
	}
</script>

<form
	class="range-form"
	onsubmit={(e) => {
		e.preventDefault();
		if (from && to && !reversed) apply({ from, to });
	}}
>
	<div class="range-body">
		<div class="range-fields">
			{#each ["Start date", "End date"] as label, i}
				{@const invalid = values[i] && !parseDateInput(values[i])}
				{@const error = invalid
					? "Use a date like 22nd December, 2026"
					: i && reversed
						? "End date must be on or after the start date"
						: ""}
				<div class="range-group">
					<label class="label-base" for="date-{i}">{label}</label>
					<input
						id="date-{i}"
						class="input-base range-input"
						class:input-invalid={!!error}
						bind:value={values[i]}
						oninput={(e) => showMonth(e.currentTarget.value)}
						aria-invalid={!!error}
						aria-describedby={error ? "error-" + i : undefined}
						placeholder="Eg. 22nd December, 2026"
						autocomplete="off"
					/>
					{#if error}<p class="range-error" id="error-{i}">{error}</p>{/if}
				</div>
			{/each}
		</div>
		<div class="range-calendars">
			{#each mobile ? [0] : [0, 1] as offset}
				{@const current = months[first + offset]}
				{@const days = eachDayOfInterval({
					start: startOfWeek(current),
					end: endOfWeek(endOfMonth(current)),
				})}
				<div class="cal-root">
					<div class="cal-header">
						<button
							class="button ghost icon cal-nav"
							type="button"
							aria-label="Previous month"
							disabled={!first}
							onclick={() => (month = first - 1)}
						>
							<ChevronLeft size={16} />
						</button>
						<div class="cal-pickers">
							<Select
								value={String(first + offset)}
								onValueChange={(v) => {
									if (v != null) month = Number(v) - offset;
								}}
							>
								<SelectTrigger
									aria-label="Month"
									class="select-trigger cal-picker cal-pickerFilled"
								>
									{format(current, "MMMM")}<ChevronsUpDown size={16} />
								</SelectTrigger>
								<SelectContent align="start" sideOffset={6} class="select-content cal-monthMenu">
									{#each months as date, i}<SelectItem
											class="select-item"
											value={String(i)}
											disabled={i < offset || i > (mobile ? 11 : 10 + offset)}
										>
											<span class="select-itemText">
												{format(date, "MMMM")}
											</span>{#if i === first + offset}<Check size={16} />{/if}
										</SelectItem>{/each}
								</SelectContent>
							</Select>
							<Select value={String(year)}>
								<SelectTrigger class="select-trigger cal-picker" aria-label="Year">
									{year}<ChevronsUpDown size={16} />
								</SelectTrigger><SelectContent
									align="start"
									sideOffset={6}
									class="select-content cal-yearMenu"
								>
									<SelectItem class="select-item" value={String(year)}>
										{year}<Check size={16} />
									</SelectItem>
								</SelectContent>
							</Select>
						</div>
						<button
							class="button ghost icon cal-nav"
							type="button"
							aria-label="Next month"
							disabled={first === (mobile ? 11 : 10)}
							onclick={() => (month = first + 1)}
						>
							<ChevronRight size={16} />
						</button>
					</div>
					<div
						class="cal-grid"
						role="group"
						aria-label={format(current, "MMMM yyyy")}
						onpointerleave={() => (hover = null)}
					>
						{#each ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"] as name}<span
								class="cal-weekday"
								aria-hidden="true"
							>
								{name}
							</span>{/each}
						{#each days as day}
							{@const selected = !!((from && isSameDay(day, from)) || (to && isSameDay(day, to)))}
							{@const left = from && end ? (from < end ? from : end) : null}
							{@const right = from && end ? (from < end ? end : from) : null}
							<div
								class="cal-cell"
								class:cal-band={left && right && day >= left && day <= right}
								class:cal-roundStart={day.getDay() === 0 || (left && isSameDay(left, day))}
								class:cal-roundEnd={day.getDay() === 6 || (right && isSameDay(day, right))}
							>
								<button
									class="button ghost icon cal-day"
									class:cal-outside={!isSameMonth(day, current)}
									class:cal-selected={selected}
									type="button"
									aria-label={format(day, "EEEE, do MMMM yyyy")}
									aria-pressed={selected}
									onclick={() => select(day)}
									onpointerenter={() => (hover = day)}
								>
									{format(day, "d")}
								</button>
							</div>
						{/each}
					</div>
				</div>{/each}
		</div>
	</div>
	<div class="range-footer">
		<button class="button default secondary" type="button" onclick={() => (values = ["", ""])}>
			Reset
		</button><button class="button default primary" disabled={!from || !to || reversed}>
			Apply date range
		</button>
	</div>
</form>
