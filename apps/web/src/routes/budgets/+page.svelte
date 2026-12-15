<script lang="ts">
	import "../../lib/styles/budgets.css";
	import Gauge from "@lucide/svelte/icons/gauge";
</script>

<div class="page-root">
	<header class="budgets-header">
		<h1 class="budgets-title">Budgets</h1>
	</header>

	<section class="panel-base budgets-empty">
		<span class="budgets-emptyIcon">
			<Gauge size={18} />
		</span>
		<strong class="budgets-emptyTitle">No budgets yet</strong>
		<p class="budgets-emptyCopy">
			Set a monthly limit for a category to track how much room you have left.
		</p>
	</section>
</div>
