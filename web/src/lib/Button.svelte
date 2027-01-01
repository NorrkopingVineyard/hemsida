<script lang="ts">
	let { label, onclick, variant = 'primary', expanded, controls }: {
		label: string;
		onclick: () => void;
		variant?: 'primary' | 'light';
		expanded?: boolean;
		controls?: string;
	} = $props();
</script>

<button type="button" class:light={variant === 'light'} {onclick}
	aria-expanded={expanded} aria-controls={controls}>{label}</button>

<style>
	button {
		max-width: 100%;
		padding: 0.6em 1.5em;
		border-radius: var(--radius-small);
		background: var(--blue);
		color: var(--white);
		font: var(--black-weight) var(--action)/1.2 var(--display);
		text-transform: uppercase;
	}

	.light {
		background: var(--white);
		color: var(--ink);
	}

	button:hover {
		background: var(--brown);
		color: var(--white);
	}

	.light:hover {
		box-shadow: inset 0 0 0 2px var(--white);
	}
</style>
