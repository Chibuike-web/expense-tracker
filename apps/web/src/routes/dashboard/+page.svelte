<script lang="ts">
	import "../../lib/styles/dashboard.css";
	import Activity from "@lucide/svelte/icons/activity";
	import ArrowRight from "@lucide/svelte/icons/arrow-right";
	import ChartNoAxesColumnIncreasing from "@lucide/svelte/icons/chart-no-axes-column-increasing";
	import CircleCheck from "@lucide/svelte/icons/circle-check";
	import CreditCard from "@lucide/svelte/icons/credit-card";
	import Fuel from "@lucide/svelte/icons/fuel";
	import Gauge from "@lucide/svelte/icons/gauge";
	import House from "@lucide/svelte/icons/house";
	import PiggyBank from "@lucide/svelte/icons/piggy-bank";
	import Plus from "@lucide/svelte/icons/plus";
	import Receipt from "@lucide/svelte/icons/receipt";
	import ShoppingBasket from "@lucide/svelte/icons/shopping-basket";
	import TrendingDown from "@lucide/svelte/icons/trending-down";
	import Zap from "@lucide/svelte/icons/zap";

	import AddExpenseDialog from "../../lib/AddExpenseDialog.svelte";
	let expenseDialogOpen = $state(false);
	const recent = [
		{
			name: "Green Basket Market",
			meta: "Weekly groceries · Today, 10:42",
			amount: "−₦38,500",
			category: "Food",
			tone: "tag-green",
			mark: "avatar-green",
			icon: ShoppingBasket,
		},
		{
			name: "Northside Fuel",
			meta: "Fuel top-up · Yesterday, 17:18",
			amount: "−₦24,000",
			category: "Transport",
			tone: "tag-amber",
			mark: "avatar-amber",
			icon: Fuel,
		},
		{
			name: "Urban Apartments",
			meta: "August rent · Aug 12",
			amount: "−₦180,000",
			category: "Housing",
			tone: "tag-purple",
			mark: "avatar-purple",
			icon: House,
		},
		{
			name: "Lagos Power Co.",
			meta: "Prepaid electricity · Aug 10",
			amount: "−₦47,500",
			category: "Utilities",
			tone: "tag-blue",
			mark: "avatar-blue",
			icon: Zap,
		},
		{
			name: "The Daily Grind",
			meta: "Coffee and breakfast · Aug 09",
			amount: "−₦8,500",
			category: "Food",
			tone: "tag-green",
			mark: "avatar-pink",
			icon: ShoppingBasket,
		},
	];

	import PeriodPicker from "../../lib/PeriodPicker.svelte";
</script>

<div class="page-root">
	<header class="dashboard-header">
		<h1 class="dashboard-title">Overview</h1>
		<div class="dashboard-actions">
			<PeriodPicker />
			<button class="button primary sm dashboard-button" onclick={() => (expenseDialogOpen = true)}>
				<Plus size={16} />
				Add expense
			</button>
			<AddExpenseDialog bind:open={expenseDialogOpen} />
		</div>
	</header>

	<section class="panel-base dashboard-statGrid" aria-label="Key figures">
		<div class="dashboard-stat">
			<span class="dashboard-statLabel">Spent</span>
			<strong class="dashboard-statValue">₦428,500</strong>
			<div class="dashboard-statFootRow">
				<span class="dashboard-statFoot dashboard-positive">
					<TrendingDown size={13} /> 8.4% vs. July
				</span>
				<span class="dashboard-statIcon" aria-hidden="true">
					<Receipt size={15} />
				</span>
			</div>
		</div>
		<div class="dashboard-stat">
			<span class="dashboard-statLabel">Remaining</span>
			<strong class="dashboard-statValue">₦221,500</strong>
			<div class="dashboard-statFootRow">
				<span class="dashboard-statFoot">34% of budget</span>
				<span class="dashboard-statIcon" aria-hidden="true">
					<PiggyBank size={15} />
				</span>
			</div>
		</div>
		<div class="dashboard-stat">
			<span class="dashboard-statLabel">Daily average</span>
			<strong class="dashboard-statValue">₦28,567</strong>
			<div class="dashboard-statFootRow">
				<span class="dashboard-statFoot">Across 15 days</span>
				<span class="dashboard-statIcon" aria-hidden="true">
					<Activity size={15} />
				</span>
			</div>
		</div>
		<div class="dashboard-stat">
			<span class="dashboard-statLabel">Transactions</span>
			<strong class="dashboard-statValue">24</strong>
			<div class="dashboard-statFootRow">
				<span class="dashboard-statFoot">6 this week</span>
				<span class="dashboard-statIcon" aria-hidden="true">
					<CreditCard size={15} />
				</span>
			</div>
		</div>
	</section>

	<section class="dashboard-columns">
		<div>
			<article class="panel-base dashboard-chartPanel" aria-labelledby="runway-title">
				<div class="panel-heading">
					<div>
						<span class="panel-kicker">Month overview</span>
						<h2 class="panel-title" id="runway-title">Spend runway</h2>
					</div>
					<span class="tag-base tag-pill tag-positive">
						<CircleCheck size={13} /> On track
					</span>
				</div>

				<div class="dashboard-legend">
					<span class="dashboard-legendItem">
						<i class="dashboard-legendDot"></i>
						Actual spend
					</span>
					<span class="dashboard-legendItem">
						<i class="dashboard-legendLine"></i>
						Budget pace
					</span>
					<span class="dashboard-legendToday">Today · Aug 15</span>
				</div>

				<svg
					class="dashboard-chartSvg"
					aria-label="Cumulative spending compared with the monthly budget pace"
					preserveAspectRatio="none"
					role="img"
					viewBox="0 0 760 168"
				>
					<defs>
						<linearGradient id="spend-fill" x1="0" x2="0" y1="0" y2="1">
							<stop class="dashboard-areaStop" offset="0%" stop-opacity="0.18" />
							<stop class="dashboard-areaStop" offset="100%" stop-opacity="0" />
						</linearGradient>
					</defs>
					<line class="dashboard-gridLine" x1="0" x2="760" y1="22" y2="22" />
					<line class="dashboard-gridLine" x1="0" x2="760" y1="75" y2="75" />
					<line class="dashboard-gridLine" x1="0" x2="760" y1="128" y2="128" />
					<path class="dashboard-paceLine" d="M0 150 L760 22" />
					<path
						class="dashboard-area"
						d="M0 151 C54 148 83 140 122 132 C176 121 193 107 244 105 C296 102 321 88 366 83 C416 77 448 60 500 63 C542 65 568 50 607 45 L607 158 L0 158 Z"
					/>
					<path
						class="dashboard-line"
						d="M0 151 C54 148 83 140 122 132 C176 121 193 107 244 105 C296 102 321 88 366 83 C416 77 448 60 500 63 C542 65 568 50 607 45"
					/>
					<line class="dashboard-todayMarker" x1="607" x2="607" y1="18" y2="158" />
					<circle class="dashboard-dot" cx="607" cy="45" r="4" />
				</svg>
				<div class="dashboard-axis">
					<span>Aug 1</span>
					<span>Aug 8</span>
					<span>Aug 15</span>
					<span>Aug 22</span>
					<span>Aug 31</span>
				</div>
			</article>

			<article class="panel-base panel-flush">
				<div class="panel-heading panel-headingInset">
					<div>
						<span class="panel-kicker">Ledger</span>
						<h2 class="panel-title">Recent transactions</h2>
					</div>
					<a class="btn-link" href="/expenses?page=1">
						View all <ArrowRight size={14} />
					</a>
				</div>
				<div class="dashboard-list">
					{#each recent as item (item.name)}
						<div class="dashboard-row">
							<span class="avatar-base {item.mark}"><item.icon size={15} /></span>
							<span class="dashboard-rowIdentity">
								<strong class="dashboard-rowName">{item.name}</strong>
								<small class="dashboard-rowMeta">{item.meta}</small>
							</span>
							<span class="tag-base {item.tone} dashboard-rowTag">{item.category}</span>
							<strong class="dashboard-rowAmount">{item.amount}</strong>
						</div>
					{/each}
				</div>
			</article>
		</div>

		<div class="dashboard-rail">
			<article class="panel-base panel-padded">
				<div class="panel-heading">
					<div>
						<span class="panel-kicker">Distribution</span>
						<h2 class="panel-title">Spend by category</h2>
					</div>
					<button class="button ghost icon" aria-label="View category insights" type="button">
						<ChartNoAxesColumnIncreasing size={15} />
					</button>
				</div>
				<div class="dashboard-categoryList">
					{@render categoryRow("₦180,000", "fillHousing", "Housing", "42%")}
					{@render categoryRow("₦96,000", "fillFood", "Food", "22%")}
					{@render categoryRow("₦65,000", "fillTransport", "Transport", "15%")}
					{@render categoryRow("₦47,500", "fillUtilities", "Utilities", "11%")}
				</div>
			</article>

			<article class="panel-base dashboard-pacePanel">
				<span class="dashboard-paceIcon">
					<Gauge size={16} />
				</span>
				<div>
					<strong class="dashboard-paceTitle">Budget pace</strong>
					<p class="dashboard-paceText">You have used 66% of the budget with 16 days remaining.</p>
				</div>
			</article>
		</div>
	</section>
</div>
{#snippet categoryRow(amount: string, fill: string, label: string, percent: string)}
	<div class="dashboard-categoryRow">
		<div class="dashboard-categoryMeta">
			<span class="dashboard-categoryLabel">{label}</span>
			<strong class="dashboard-categoryAmount">{amount}</strong>
		</div>
		<div class="dashboard-track">
			<span class="dashboard-fill dashboard-{fill}"></span>
		</div>
		<span class="dashboard-percent">{percent}</span>
	</div>
{/snippet}
