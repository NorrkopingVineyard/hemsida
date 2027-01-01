<script lang="ts">
	let { href, label }: { href: string; label: string } = $props();
</script>

<a {href}>{label} <span aria-hidden="true">&gt;</span></a>

<style>
	a {
		display: inline-block;
		font: italic var(--black-weight) var(--small)/1.2 var(--body);
	}

	a:hover {
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
</style>
