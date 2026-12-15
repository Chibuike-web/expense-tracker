<script lang="ts">
	import "../../lib/styles/recurring.css";
	import Repeat from "@lucide/svelte/icons/repeat";
</script>

<div class="page-root">
	<header class="recurring-header">
		<h1 class="recurring-title">Recurring</h1>
	</header>

	<section class="panel-base recurring-empty">
		<span class="recurring-emptyIcon">
			<Repeat size={18} />
		</span>
		<strong class="recurring-emptyTitle">No recurring expenses yet</strong>
		<p class="recurring-emptyCopy">
			Recurring expenses will appear here once you mark an expense as repeating.
		</p>
	</section>
</div>
