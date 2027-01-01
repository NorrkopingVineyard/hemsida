<script lang="ts">
	let { level, text, size = 'section' }: {
		level: 1 | 2 | 3 | 4 | 5 | 6;
		text: string;
		size?: 'section' | 'hero';
	} = $props();
</script>

<svelte:element this={`h${level}`} class:hero={size === 'hero'}>{text}</svelte:element>

<style>
	h1, h2, h3, h4, h5, h6 {
		font: var(--black-weight) var(--heading)/1.2 var(--display);
		text-transform: uppercase;
	}

	.hero {
		font-size: var(--hero);
		text-transform: none;
	}
</style>
