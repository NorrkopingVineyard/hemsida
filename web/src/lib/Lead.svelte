<script lang="ts">
	let { text }: { text: string } = $props();
</script>

<p>{text}</p>

<style>
	p {
		font: var(--black-weight) var(--lead)/1.2 var(--display);
		color: var(--lead-color, var(--blue));
	}
</style>
