<script lang="ts">
	import RoundedImage, { type Photo } from './RoundedImage.svelte';

	let { photo, link }: { photo: Photo; link?: { href: string; label: string } } = $props();
</script>

{#if link}
	<a href={link.href} aria-label={link.label}>
		<RoundedImage {photo} />
	</a>
{:else}
	<div><RoundedImage {photo} /></div>
{/if}

<style>
	a, div {
		display: block;
		aspect-ratio: 376 / 493;
		border-radius: var(--radius-medium);
	}

	a:hover {
		outline: 3px solid currentColor;
		outline-offset: 4px;
	}
</style>
