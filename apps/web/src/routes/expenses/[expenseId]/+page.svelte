<script lang="ts">
	import "../../../lib/styles/detail.css";
	import ArrowLeft from "@lucide/svelte/icons/arrow-left";
	import CircleCheck from "@lucide/svelte/icons/circle-check";
	import CreditCard from "@lucide/svelte/icons/credit-card";
	import Fuel from "@lucide/svelte/icons/fuel";
	import MoreHorizontal from "@lucide/svelte/icons/more-horizontal";
	import Pencil from "@lucide/svelte/icons/pencil";
	import Trash2 from "@lucide/svelte/icons/trash-2";
	import { page } from "$app/state";
	let expenseId = $derived(page.params.expenseId ?? "");
</script>

<div class="page-root">
	<header class="detail-header">
		<h1 class="detail-title">Northside Fuel</h1>
		<a class="btn-quietLink" href="/expenses?page=1">
			<ArrowLeft size={15} /> Back to expenses
		</a>
	</header>

	<section class="detail-layout">
		<article class="panel-base detail-hero">
			<span class="avatar-base avatar-amber detail-heroMark">
				<Fuel size={28} />
			</span>
			<span class="tag-base tag-pill tag-positive">
				<CircleCheck size={13} /> Cleared
			</span>
			<strong class="detail-heroAmount">₦24,000</strong>
			<span class="detail-heroDate">August 14, 2026 · 5:18 PM</span>
			<div class="detail-heroActions">
				<button class="button secondary sm" type="button">
					<Pencil size={14} /> Edit
				</button>
				<button class="button secondary sm" type="button">
					<Trash2 size={14} /> Delete
				</button>
				<button class="button secondary icon" aria-label="More options" type="button">
					<MoreHorizontal size={16} />
				</button>
			</div>
		</article>

		<div>
			<article class="panel-base panel-padded">
				<div class="panel-heading">
					<div>
						<span class="panel-kicker">Details</span>
						<h2 class="panel-title">About this entry</h2>
					</div>
				</div>
				<dl class="detail-list">
					<div class="detail-row">
						<dt class="detail-label">Description</dt>
						<dd class="detail-value">Fuel top-up</dd>
					</div>
					<div class="detail-row">
						<dt class="detail-label">Category</dt>
						<dd class="detail-value">
							<span class="tag-base tag-amber">Transport</span>
						</dd>
					</div>
					<div class="detail-row">
						<dt class="detail-label">Payment method</dt>
						<dd class="detail-value">
							<CreditCard size={15} /> Personal debit card
						</dd>
					</div>
					<div class="detail-row">
						<dt class="detail-label">Added by</dt>
						<dd class="detail-value">
							<span class="avatar-base avatar-slate">CM</span> Chibuike
						</dd>
					</div>
					<div class="detail-row">
						<dt class="detail-label">Reference</dt>
						<dd class="detail-reference">EXP-{expenseId.padStart(4, "0")}</dd>
					</div>
				</dl>
			</article>

			<article class="panel-base panel-padded" style="margin-top:16px">
				<div class="panel-heading">
					<div>
						<span class="panel-kicker">History</span>
						<h2 class="panel-title">Activity</h2>
					</div>
				</div>
				<div class="detail-timeline">
					<div class="detail-timelineRow">
						<span class="detail-timelineDot"></span>
						<span>
							<strong class="detail-timelineText">Expense recorded</strong>
							<small class="detail-timelineMeta">Aug 14, 2026 · 5:18 PM</small>
						</span>
					</div>
					<div class="detail-timelineRow">
						<span class="detail-timelineDot detail-timelineDotMuted"></span>
						<span>
							<strong class="detail-timelineText">Categorized as Transport</strong>
							<small class="detail-timelineMeta">Aug 14, 2026 · 5:19 PM</small>
						</span>
					</div>
				</div>
			</article>
		</div>
	</section>
</div>
