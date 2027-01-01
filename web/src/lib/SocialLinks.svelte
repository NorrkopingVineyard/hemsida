<script lang="ts">
	import Icon from '@iconify/svelte/dist/OfflineIcon.svelte';
	import facebookIcon from '@iconify-icons/akar-icons/facebook-fill';
	import instagramIcon from '@iconify-icons/akar-icons/instagram-fill';

	let { facebook, instagram }: { facebook: string; instagram: string } = $props();
</script>

<div>
	<a href={facebook} aria-label="Facebook"><Icon mode="mask" icon={facebookIcon} /></a>
	<a href={instagram} aria-label="Instagram"><Icon mode="mask" icon={instagramIcon} /></a>
</div>

<style>
	div {
		display: flex;
		gap: var(--card-padding);
		font-size: var(--icon-size);
	}

	a {
		display: flex;
		border-radius: var(--radius-small);
	}

	a:hover {
		outline: 2px solid currentColor;
		outline-offset: 4px;
	}
</style>
