<script lang="ts">
	let { name, option, enabled = $bindable() }: {
		name: string;
		option: string;
		enabled: boolean;
	} = $props();
</script>

<div>
	<h2>{name}</h2>
	<label>
		{option}
		<input type="checkbox" role="switch" bind:checked={enabled} />
	</label>
</div>

<style>
	div, label {
		display: flex;
		align-items: center;
		gap: var(--space-1);
	}

	div {
		justify-content: space-between;
		flex-wrap: wrap;
		padding-block: var(--space-2);
		color: var(--brown);
	}

	h2 {
		font: 700 1.125rem/1.2 var(--display);
	}

	label {
		font-size: 0.875rem;
		cursor: pointer;
		min-height: var(--space-4);
	}

	input {
		appearance: none;
		margin: 0;
		width: 2.25rem;
		padding: 0.1875rem;
		border-radius: var(--radius-small);
		background: var(--olive);
		cursor: pointer;
	}

	input::before {
		content: '';
		display: block;
		width: var(--space-2);
		height: var(--space-2);
		border-radius: 50%;
		background: var(--brown);
	}

	input:checked {
		background: var(--blue);
	}

	input:checked::before {
		background: var(--white);
		transform: translateX(0.875rem);
	}

	@media (forced-colors: active) {
		input { appearance: auto; }
	}
</style>
