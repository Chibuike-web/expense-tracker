<script lang="ts">
	import "./styles/category.css";
	let { cancel }: { cancel: () => void } = $props();
</script>

<form class="category-form" onsubmit={(e) => e.preventDefault()}>
	<label class="category-group" style="align-items:stretch" for="category-name">
		<span class="label-base">Name</span><input
			class="input-base category-input"
			id="category-name"
			placeholder="Eg. Subscription"
			autocomplete="off"
		/>
	</label>
	<div class="category-group">
		<span class="field-label category-label" id="colour">Colour</span>
		<div role="radiogroup" aria-labelledby="colour" class="category-swatches">
			{#each ["Purple", "Green", "Amber", "Blue", "Pink"] as name, i}
				<input
					type="radio"
					name="colour"
					class="category-swatch category-{name.toLowerCase()}"
					checked={i === 0}
					value={name}
					aria-label={name}
				/>
			{/each}
		</div>
	</div>
	<div class="category-footer">
		<button class="button sm ghost category-cancel" type="button" onclick={cancel}>
			Cancel
		</button><button class="button sm primary">Create</button>
	</div>
</form>
