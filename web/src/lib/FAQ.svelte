<script lang="ts">
	import type { SectionBackground } from './background';
	import BodyText from './BodyText.svelte';

	let { items, background = 'olive' }: {
		items: { question: string; answer: string }[];
		background?: SectionBackground;
	} = $props();
</script>

{#each items as item (item)}
	<details data-section-background={background}>
		<summary>{item.question}</summary>
		<div><BodyText text={item.answer} /></div>
	</details>
{/each}

<style>
	details {
		border-radius: var(--radius-medium);
	}

	details + details {
		margin-top: var(--space-2);
	}

	summary {
		display: flex;
		gap: var(--space-2);
		align-items: center;
		justify-content: space-between;
		font: var(--black-weight) var(--action)/1.2 var(--display);
		cursor: pointer;
		border-radius: inherit;
		padding: var(--space-3) var(--card-padding);
	}

	summary::-webkit-details-marker {
		display: none;
	}

	summary::after {
		content: '';
		width: 0.55em;
		height: 0.55em;
		flex-shrink: 0;
		border-right: 0.12em solid;
		border-bottom: 0.12em solid;
		transform: translateY(-20%) rotate(45deg);
	}

	details[open] summary::after {
		transform: translateY(20%) rotate(225deg);
	}

	div {
		padding: 0 var(--card-padding) var(--space-4);
	}
</style>
