<script lang="ts">
	import "../../lib/styles/reports.css";
	import ChartNoAxesColumnIncreasing from "@lucide/svelte/icons/chart-no-axes-column-increasing";
</script>

<div class="page-root">
	<header class="reports-header">
		<h1 class="reports-title">Reports</h1>
	</header>

	<section class="panel-base reports-empty">
		<span class="reports-emptyIcon">
			<ChartNoAxesColumnIncreasing size={18} />
		</span>
		<strong class="reports-emptyTitle">Reports are coming soon</strong>
		<p class="reports-emptyCopy">
			Once you have a few months of expenses, trends and breakdowns will show up here.
		</p>
	</section>
</div>
