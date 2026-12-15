<script lang="ts">
	import { page } from "$app/state";
	import { goto } from "$app/navigation";
	import "../../lib/styles/expenses.css";
	import Calendar from "@lucide/svelte/icons/calendar";
	import ChevronDown from "@lucide/svelte/icons/chevron-down";
	import ChevronLeft from "@lucide/svelte/icons/chevron-left";
	import ChevronRight from "@lucide/svelte/icons/chevron-right";
	import ChevronsUpDown from "@lucide/svelte/icons/chevrons-up-down";
	import CreditCard from "@lucide/svelte/icons/credit-card";
	import Download from "@lucide/svelte/icons/download";
	import Fuel from "@lucide/svelte/icons/fuel";
	import House from "@lucide/svelte/icons/house";
	import ListFilter from "@lucide/svelte/icons/list-filter";
	import MoreHorizontal from "@lucide/svelte/icons/more-horizontal";
	import Plus from "@lucide/svelte/icons/plus";
	import Search from "@lucide/svelte/icons/search";
	import ShoppingBasket from "@lucide/svelte/icons/shopping-basket";
	import TrendingDown from "@lucide/svelte/icons/trending-down";
	import Utensils from "@lucide/svelte/icons/utensils";
	import Zap from "@lucide/svelte/icons/zap";
	import AddExpenseDialog from "../../lib/AddExpenseDialog.svelte";
	let expenseDialogOpen = $state(false);
	type Expense = {
		id: number;
		merchant: string;
		description: string;
		category: "Food" | "Transport" | "Housing" | "Utilities";
		method: string;
		spentAt: string;
		relative: string;
		amount: number;
		icon: typeof Fuel;
		mark: string;
	};

	const categoryTone = {
		Food: "tag-green",
		Transport: "tag-amber",
		Housing: "tag-purple",
		Utilities: "tag-blue",
	} as const;

	const expenses: Expense[] = [
		{
			id: 1,
			merchant: "Green Basket Market",
			description: "Weekly groceries",
			category: "Food",
			method: "Personal card",
			spentAt: "Aug 15, 2026",
			relative: "Just now",
			amount: 38500,
			icon: ShoppingBasket,
			mark: "avatar-green",
		},
		{
			id: 2,
			merchant: "Northside Fuel",
			description: "Fuel top-up",
			category: "Transport",
			method: "Personal card",
			spentAt: "Aug 14, 2026",
			relative: "1d ago",
			amount: 24000,
			icon: Fuel,
			mark: "avatar-amber",
		},
		{
			id: 3,
			merchant: "Urban Apartments",
			description: "August rent",
			category: "Housing",
			method: "Bank transfer",
			spentAt: "Aug 12, 2026",
			relative: "3d ago",
			amount: 180000,
			icon: House,
			mark: "avatar-purple",
		},
		{
			id: 4,
			merchant: "Lagos Power Co.",
			description: "Prepaid electricity",
			category: "Utilities",
			method: "Bank transfer",
			spentAt: "Aug 10, 2026",
			relative: "5d ago",
			amount: 47500,
			icon: Zap,
			mark: "avatar-blue",
		},
		{
			id: 5,
			merchant: "The Daily Grind",
			description: "Coffee and breakfast",
			category: "Food",
			method: "Personal card",
			spentAt: "Aug 09, 2026",
			relative: "6d ago",
			amount: 8500,
			icon: Utensils,
			mark: "avatar-pink",
		},
	];

	const naira = new Intl.NumberFormat("en-NG", {
		style: "currency",
		currency: "NGN",
		maximumFractionDigits: 0,
	});

	type SortKey = "merchant" | "category" | "spentAt" | "amount";

	let category = $derived(page.url.searchParams.get("category") || "");
	let requestedPage = $derived(Number(page.url.searchParams.get("page")));
	let currentPage = $derived(
		Number.isInteger(requestedPage) && requestedPage >= 1 ? requestedPage : 1,
	);

	let sort = $state<{ key: SortKey; direction: "asc" | "desc" }>({
		key: "spentAt",
		direction: "desc",
	});
	let filtered = $derived(
		category
			? expenses.filter((expense) => expense.category.toLowerCase() === category.toLowerCase())
			: expenses,
	);
	let visible = $derived(
		[...filtered].sort((left, right) => {
			const factor = sort.direction === "asc" ? 1 : -1;

			if (sort.key === "amount") return (left.amount - right.amount) * factor;
			// Lower ids are more recent, so descending order means id ascending.
			if (sort.key === "spentAt") return (left.id - right.id) * -factor;

			return left[sort.key].localeCompare(right[sort.key]) * factor;
		}),
	);
	function toggleSort(key: SortKey) {
		sort = { key, direction: sort.key === key && sort.direction === "asc" ? "desc" : "asc" };
	}
	function changeCategory(value: string) {
		const url = new URL(page.url.href);
		if (value) url.searchParams.set("category", value);
		else url.searchParams.delete("category");
		url.searchParams.set("page", "1");
		goto(url);
	}
</script>

<div class="page-root">
	<header class="expenses-header">
		<h1 class="expenses-title">Expenses</h1>
		<div class="expenses-actions">
			<button class="button secondary sm" type="button">
				<Download size={15} /> Export
			</button>
			<button class="button primary sm" type="button" onclick={() => (expenseDialogOpen = true)}>
				<Plus size={15} /> Add expense
			</button>
			<AddExpenseDialog bind:open={expenseDialogOpen} />
		</div>
	</header>

	<section class="panel-base expenses-summaryGrid" aria-label="Expense summary">
		<div class="expenses-summaryItem">
			<span class="expenses-summaryLabel">August spend</span>
			<strong class="expenses-summaryValue">₦298,500</strong>
			<span class="expenses-summaryFoot expenses-positive">
				<TrendingDown size={13} /> 8.4% from July
			</span>
		</div>
		<div class="expenses-summaryItem">
			<span class="expenses-summaryLabel">Transactions</span>
			<strong class="expenses-summaryValue">24</strong>
			<span class="expenses-summaryFoot">{visible.length} shown on this page</span>
		</div>
		<div class="expenses-summaryItem">
			<span class="expenses-summaryLabel">Largest category</span>
			<strong class="expenses-summaryValue">Housing</strong>
			<span class="expenses-summaryFoot">42% of monthly spend</span>
		</div>
	</section>

	<section class="panel-base panel-flush">
		<div class="panel-heading panel-headingInset">
			<div>
				<h2 class="panel-title">All transactions</h2>
				<p class="panel-copy">A complete record of your expense activity.</p>
			</div>
			<span class="tag-count">{visible.length} records</span>
		</div>

		<div class="expenses-toolbar">
			<div class="expenses-tabs" aria-label="Expense views">
				<button class="button ghost sm expenses-tab expenses-tabActive" type="button"> All </button>
				<button class="button ghost sm expenses-tab" type="button"> Recurring </button>
				<button class="button ghost sm expenses-tab" type="button"> Needs review </button>
			</div>
			<div class="expenses-filters">
				<label class="field-search">
					<Search size={15} />
					<input
						class="field-searchInput"
						aria-label="Search expenses"
						placeholder="Search by name, category, etc…"
					/>
				</label>
				<label class="field-pillSelect">
					<ListFilter size={14} />
					<select
						class="field-bareSelect"
						aria-label="Filter by category"
						value={category ?? ""}
						onchange={(event) => changeCategory(event.currentTarget.value)}
					>
						<option value="">All categories</option>
						<option value="food">Food</option>
						<option value="transport">Transport</option>
						<option value="housing">Housing</option>
						<option value="utilities">Utilities</option>
					</select>
					<ChevronDown size={13} />
				</label>
				<button class="button ghost sm field-pillSelect" type="button">
					<Calendar size={14} /> Aug 01 — Aug 31 <ChevronDown size={13} />
				</button>
			</div>
		</div>

		{#if visible.length === 0}
			<div class="expenses-empty">
				<strong class="expenses-emptyTitle"> No expenses in this category </strong>
				<p class="expenses-emptyCopy">Try a different category, or add the first expense.</p>
				<button class="button primary sm" type="button" onclick={() => (expenseDialogOpen = true)}>
					<Plus size={15} /> Add expense
				</button>
			</div>
		{:else}
			<div class="table-scroll">
				<table class="table-root">
					<thead>
						<tr>
							<th class="table-head" scope="col">
								<button
									class="button ghost sm table-sortButton"
									type="button"
									onclick={() => toggleSort("merchant")}
								>
									Expense <ChevronsUpDown class="table-sortGlyph" size={14} />
								</button>
							</th>
							<th class="table-head" scope="col">
								<button
									class="button ghost sm table-sortButton"
									type="button"
									onclick={() => toggleSort("category")}
								>
									Category <ChevronsUpDown class="table-sortGlyph" size={14} />
								</button>
							</th>
							<th class="table-head" scope="col"> Method </th>
							<th class="table-head" scope="col"> Added by </th>
							<th class="table-head" scope="col">
								<button
									class="button ghost sm table-sortButton"
									type="button"
									onclick={() => toggleSort("spentAt")}
								>
									Date <ChevronsUpDown class="table-sortGlyph" size={14} />
								</button>
							</th>
							<th class="table-head table-headRight" scope="col">
								<button
									class="button ghost sm table-sortButton"
									type="button"
									onclick={() => toggleSort("amount")}
								>
									Amount <ChevronsUpDown class="table-sortGlyph" size={14} />
								</button>
							</th>
							<th class="table-head" aria-label="Row actions" scope="col"></th>
						</tr>
					</thead>
					<tbody>
						{#each visible as expense (expense.id)}
							<tr class="table-row">
								<td class="table-cell">
									<span class="table-identity">
										<span class="avatar-base {expense.mark}"><expense.icon size={15} /></span>
										<span class="expenses-tableIdentitySub">
											<a class="table-nameLink" href="/expenses/{expense.id}">
												{expense.merchant}
											</a>
											<small class="table-nameSub">{expense.description}</small>
										</span>
									</span>
								</td>
								<td class="table-cell">
									<span class="tag-base {categoryTone[expense.category]}">
										{expense.category}
									</span>
								</td>
								<td class="table-cell">
									<span class="expenses-methodCell">
										<CreditCard size={15} />
										{expense.method}
									</span>
								</td>
								<td class="table-cell">
									<span class="expenses-personCell">
										<span class="avatar-base avatar-slate expenses-personAvatar"> CM </span>
										Chibuike
									</span>
								</td>
								<td class="table-cell table-muted">{expense.relative}</td>
								<td class="table-cell table-amount">
									−{naira.format(expense.amount)}
								</td>
								<td class="table-cell">
									<button
										class="button ghost icon"
										aria-label={`More options for ${expense.merchant}`}
										type="button"
									>
										<MoreHorizontal size={16} />
									</button>
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		{/if}

		<div class="table-footer">
			<span>Page {currentPage} of 1 · 24 total transactions</span>
			<div class="expenses-pagination">
				<button
					class="button ghost icon expenses-pageButton expenses-pageButtonDisabled"
					aria-label="Previous page"
					disabled
					type="button"
				>
					<ChevronLeft size={14} />
				</button>
				<button
					class="button ghost sm expenses-pageButton expenses-pageButtonCurrent expenses-pageNumber"
					aria-current="page"
					type="button"
				>
					1
				</button>
				<button
					class="button ghost icon expenses-pageButton expenses-pageButtonDisabled"
					aria-label="Next page"
					disabled
					type="button"
				>
					<ChevronRight size={14} />
				</button>
			</div>
		</div>
	</section>
</div>
