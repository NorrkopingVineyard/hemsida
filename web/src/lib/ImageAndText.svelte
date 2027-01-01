<script lang="ts">
	import type { SectionBackground } from './background';
	import BodyText from './BodyText.svelte';
	import Button from './Button.svelte';
	import Heading from './Heading.svelte';
	import Label from './Label.svelte';
	import RoundedImage, { type Photo } from './RoundedImage.svelte';

	let { photo, heading, body, question, action, level = 2, background = 'olive' }: {
		background?: SectionBackground;
		photo: Photo;
		heading: string;
		body: string;
		question?: string;
		action?: { label: string; onclick: () => void };
		level?: 1 | 2 | 3;
	} = $props();
</script>

<div class="section" data-section-background={background}>
	<div class="layout">
		<div class="photo">
			<RoundedImage {photo} />
		</div>
		<div class="text">
			<Heading text={heading} {level} />
			<BodyText text={body} />
			{#if question || action}
				<div class="action">
					{#if question}
						<Label text={question} prominent />
					{/if}
					{#if action}
						<Button {...action} variant={background === 'cream' ? 'primary' : 'light'} />
					{/if}
				</div>
			{/if}
		</div>
	</div>
</div>

<style>
	.section {
		padding: clamp(var(--space-4), 6.4vw, 6rem) 9.45%;
	}

	.layout {
		display: grid;
		max-width: 76.625rem;
		margin-inline: auto;
		align-items: center;
		grid-template-columns: 49.2% 37.2%;
		gap: 11.1%;
	}

	.photo {
		aspect-ratio: 603 / 655;
	}

	.text, .action {
		display: grid;
		justify-items: start;
		gap: var(--space-4);
	}

	.action {
		margin-top: clamp(var(--space-2), 18vw - 9rem, 8rem);
		gap: var(--space-3);
	}

	@media (max-width: 54rem) {
		.section {
			padding-inline: var(--inset);
		}

		.layout {
			grid-template-columns: 100%;
			gap: var(--space-4);
		}

		.photo {
			aspect-ratio: 300 / 217;
		}

		.text, .action {
			gap: var(--space-2);
		}

		.action {
			margin-top: 0;
		}
	}
</style>
