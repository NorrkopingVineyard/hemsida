<script lang="ts">
	import type { SectionBackground } from './background';
	import Heading from './Heading.svelte';
	import Label from './Label.svelte';
	import type { Photo } from './RoundedImage.svelte';

	let { photo, title, label, when, where, level = 3, background = 'olive' }: {
		photo: Photo;
		title: string;
		label?: string;
		when: string;
		where: string;
		level?: 2 | 3 | 4 | 5 | 6;
		background?: SectionBackground;
	} = $props();
</script>

<article data-section-background={background}>
	<img src={photo.src} alt={photo.alt} style:object-position={photo.position} />
	<div>
		{#if label}
			<p>•&nbsp; {label}</p>
		{/if}
		<Heading text={title} {level} size="event" />
		<Label text={when} />
		<Label text={where} />
	</div>
</article>

<style>
	article {
		overflow: hidden;
		border-radius: var(--radius-large);
	}

	img {
		display: block;
		width: 100%;
		aspect-ratio: 457 / 331;
		object-fit: cover;
	}

	div {
		padding: var(--card-padding) clamp(var(--space-3), 2vw, var(--space-4));
		min-height: clamp(11rem, 15.35vw, 14.5rem);
	}

	p {
		font: italic var(--black-weight) var(--small)/1.2 var(--body);
		text-transform: uppercase;
		margin: 0 0 var(--space-1) var(--space-1);
	}
</style>
