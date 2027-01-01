<script lang="ts">
	import type { Snippet } from 'svelte';

	let { columns = 3, children }: { columns?: 2 | 3; children: Snippet } = $props();
</script>

<div style:--columns={columns}>
	{@render children()}
</div>

<style>
	div {
		display: grid;
		grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
		gap: var(--card-gap);
	}

	@media (max-width: 47rem) {
		div { grid-template-columns: minmax(0, 1fr); }
	}
</style>
