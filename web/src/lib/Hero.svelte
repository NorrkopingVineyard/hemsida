<script lang="ts">
	import Heading from './Heading.svelte';
	import Label from './Label.svelte';
	import type { Photo } from './RoundedImage.svelte';

	let { photo, mobileSrc, heading, subtitle, level = 2 }: {
		photo: Photo;
		mobileSrc?: string;
		heading: string;
		subtitle?: string;
		level?: 1 | 2 | 3;
	} = $props();
</script>

<div class="hero">
	<picture>
		{#if mobileSrc}
			<source media="(max-width: 40rem)" srcset={mobileSrc} />
		{/if}
		<img src={photo.src} alt={photo.alt} style:object-position={photo.position} fetchpriority="high" />
	</picture>
	<div class="content">
		<Heading {level} text={heading} size="hero" />
		{#if subtitle}
			<Label text={subtitle} />
		{/if}
	</div>
</div>

<style>
	.hero {
		position: relative;
		isolation: isolate;
		display: grid;
		align-items: end;
		width: calc(100% - 2 * var(--gutter));
		max-width: 91.6875rem;
		aspect-ratio: 1467 / 906;
		margin-inline: auto;
		border-radius: var(--radius-large);
		overflow: hidden;
		background: var(--brown);
		color: var(--cream);
	}

	picture, picture::after {
		position: absolute;
		inset: 0;
	}

	picture {
		z-index: -1;
	}

	img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	picture::after {
		content: '';
		background: linear-gradient(to top, rgb(0 0 0 / 52%), rgb(0 0 0 / 34%) 31%, transparent 65%);
	}

	.content {
		display: grid;
		gap: var(--space-1);
		margin: 10%;
		max-width: 63.5%;
		text-shadow: 0 1px 5px rgb(0 0 0 / 25%);
		text-wrap: balance;
	}

	@media (max-width: 40rem) {
		.hero {
			aspect-ratio: 369 / 426;
		}

		.content {
			margin: 15% 7%;
			max-width: 78%;
		}

		/* Match the zoom and left-aligned crop of the portrait in Frame 1. */
		source + img {
			position: absolute;
			top: -6.38%;
			width: 132.04%;
			height: 124.36%;
		}
	}
</style>
