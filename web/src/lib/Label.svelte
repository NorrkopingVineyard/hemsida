<script lang="ts">
	let { text, prominent = false }: { text: string; prominent?: boolean } = $props();
</script>

<p class:prominent>{text}</p>

<style>
	p {
		font: italic 500 var(--small)/1.2 var(--body);
	}

	.prominent {
		font-size: clamp(var(--small), 0.8rem + 0.8vw, var(--action));
	}
</style>
