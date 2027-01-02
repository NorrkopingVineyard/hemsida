<script lang="ts">
	import type { SectionBackground } from './background';
	import BodyText from './BodyText.svelte';
	import CardGrid from './CardGrid.svelte';
	import Heading from './Heading.svelte';
	import type { Photo } from './RoundedImage.svelte';
	import SocialCard from './SocialCard.svelte';
	import SocialLinks from './SocialLinks.svelte';

	let { heading, body, facebook, instagram, photos = [], level = 2, background = 'cream' }: {
		heading: string;
		body: string;
		facebook: string;
		instagram: string;
		photos?: Photo[];
		level?: 2 | 3 | 4;
		background?: SectionBackground;
	} = $props();
</script>

<div class="section" data-section-background={background}>
	<div class="content">
		<header>
			<div>
				<Heading text={heading} {level} />
				<BodyText text={body} />
			</div>
			<SocialLinks {facebook} {instagram} />
		</header>
		{#if photos.length}
			<CardGrid>
				{#each photos as photo}
					<SocialCard {photo} link={{ href: instagram, label: `${photo.alt} Instagram` }} />
				{/each}
			</CardGrid>
		{/if}
	</div>
</div>

<style>
	.section {
		padding: var(--space-5) var(--gutter);
	}

	.content {
		display: grid;
		gap: var(--space-5);
		max-width: var(--content-width);
		margin-inline: auto;
	}

	header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: var(--space-3);
		color: var(--lead-color);
	}

	header > div {
		display: grid;
		gap: var(--card-gap);
		max-width: 26.875rem;
		color: var(--ink);
	}

	[data-section-background="brown"] header > div {
		color: var(--cream);
	}
</style>
