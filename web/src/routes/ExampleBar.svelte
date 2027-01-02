<script lang="ts">
	import { sectionBackgrounds, type SectionBackground } from '#lib';

	const colors: Record<SectionBackground, string> = {
		cream: 'Kräm', olive: 'Oliv', brown: 'Brun', blue: 'Blå'
	};

	let { name, option, enabled = $bindable(), background = $bindable() }: {
		name: string;
		option?: string;
		enabled?: boolean;
		background?: SectionBackground;
	} = $props();
</script>

<div>
	<h2>{name}</h2>
	{#if background}
		<div class="swatches" role="radiogroup" aria-label={`Bakgrund för ${name}`}>
			Bakgrund
			{#each sectionBackgrounds as color}
				<label title={colors[color]}>
					<input type="radio" {name} value={color} bind:group={background}
						aria-label={colors[color]} style:background-color={`var(--${color})`} />
				</label>
			{/each}
		</div>
	{/if}
	{#if option}
		<label>
			{option}
			<input type="checkbox" role="switch" bind:checked={enabled} />
		</label>
	{/if}
</div>

<style>
	div, label {
		display: flex;
		align-items: center;
		gap: var(--space-1);
	}

	div:not(.swatches) {
		justify-content: space-between;
		flex-wrap: wrap;
		padding-block: var(--space-2);
		color: var(--brown);
	}

	h2 {
		font: 700 1.125rem/1.2 var(--display);
		margin-right: auto;
	}

	label, .swatches {
		font-size: 0.875rem;
	}

	label {
		cursor: pointer;
		min-height: var(--space-4);
	}

	.swatches {
		gap: 0;
		margin-right: var(--space-2);
	}

	.swatches label {
		padding-inline: 0.375rem;
	}

	.swatches label:first-child {
		margin-left: var(--space-1);
	}

	input[type=radio] {
		appearance: none;
		margin: 0;
		width: var(--space-3);
		height: var(--space-3);
		border-radius: 50%;
		border: 1px solid rgb(0 0 0 / 25%);
		cursor: pointer;
	}

	input[type=radio]:checked {
		box-shadow: 0 0 0 2px var(--cream), 0 0 0 4px var(--brown);
	}

	input[type=radio]:focus-visible {
		outline-offset: 6px;
	}

	@media (max-width: 34rem) {
		.swatches {
			order: 1;
			width: 100%;
		}
	}

	input[type=checkbox] {
		appearance: none;
		margin: 0;
		width: 2.25rem;
		padding: 0.1875rem;
		border-radius: var(--radius-small);
		background: var(--olive);
		cursor: pointer;
	}

	input[type=checkbox]::before {
		content: '';
		display: block;
		width: var(--space-2);
		height: var(--space-2);
		border-radius: 50%;
		background: var(--brown);
	}

	input[type=checkbox]:checked {
		background: var(--blue);
	}

	input[type=checkbox]:checked::before {
		background: var(--white);
		transform: translateX(0.875rem);
	}

	@media (forced-colors: active) {
		input[type] { appearance: auto; }
	}
</style>
