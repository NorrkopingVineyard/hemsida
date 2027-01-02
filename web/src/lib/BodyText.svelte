<script lang="ts">
	let { text }: { text: string } = $props();
</script>

<p>{text}</p>

<style>
	p {
		font: 400 var(--copy)/1.2 var(--body);
		white-space: pre-line;
	}
</style>
