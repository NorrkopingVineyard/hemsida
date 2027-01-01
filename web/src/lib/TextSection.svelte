<script lang="ts">
	import type { SectionBackground } from './background';
	import Lead from './Lead.svelte';
	import BodyText from './BodyText.svelte';
	import ArrowLink from './ArrowLink.svelte';

	let { lead, body, link, background = 'cream' }: {
		background?: SectionBackground;
		lead: string;
		body?: string;
		link?: { href: string; label: string };
	} = $props();
</script>

<div class="text" data-section-background={background}>
	<Lead text={lead} />
	{#if body}
		<BodyText text={body} />
	{/if}
	{#if link}
		<ArrowLink {...link} />
	{/if}
</div>

<style>
	.text {
		display: grid;
		justify-items: start;
		gap: clamp(var(--space-2), 2vw, var(--space-4));
		max-width: 94.5rem;
		margin-inline: auto;
		padding: var(--space-6) var(--inset);
		grid-template-columns: minmax(0, 48.8125rem);
	}
</style>
