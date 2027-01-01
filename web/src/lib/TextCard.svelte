<script lang="ts">
	import Icon, { type IconifyIcon } from '@iconify/svelte/dist/OfflineIcon.svelte';
	import type { SectionBackground } from './background';
	import Heading from './Heading.svelte';
	import BodyText from './BodyText.svelte';

	let { title, body, icon, level = 3, background = 'olive' }: {
		title: string;
		body: string;
		icon?: IconifyIcon;
		level?: 2 | 3 | 4 | 5 | 6;
		background?: SectionBackground;
	} = $props();
</script>

<article data-section-background={background} class:with-icon={icon}>
	<div>
		<Heading text={title} {level} size={icon ? 'card' : 'box'} />
		<BodyText text={body} />
	</div>
	{#if icon}
		<Icon {icon} aria-hidden="true" />
	{/if}
</article>

<style>
	article {
		border-radius: var(--radius-medium);
		padding: clamp(var(--space-3), 3.2vw, var(--space-5)) var(--card-padding) var(--space-3);
		min-height: clamp(10rem, 14.22vw, 13.4375rem);
	}

	div {
		display: grid;
		gap: var(--card-gap);
	}

	.with-icon {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		align-items: start;
		gap: var(--space-2);
		font-size: var(--icon-size);
		padding-bottom: var(--card-padding);
	}
</style>
