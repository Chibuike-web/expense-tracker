<script lang="ts">
	import "../../lib/styles/inbox.css";
	import Bell from "@lucide/svelte/icons/bell";
</script>

<div class="page-root">
	<header class="inbox-header">
		<h1 class="inbox-title">Inbox</h1>
	</header>

	<section class="panel-base inbox-empty">
		<span class="inbox-emptyIcon">
			<Bell size={18} />
		</span>
		<strong class="inbox-emptyTitle">You're all caught up</strong>
		<p class="inbox-emptyCopy">New alerts and updates will appear here.</p>
	</section>
</div>
