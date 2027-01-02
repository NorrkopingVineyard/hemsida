<script module lang="ts">
	export type Photo = {
		src: string;
		alt: string;
		position?: string;
		mobilePosition?: string;
	};
</script>

<script lang="ts">
	let { photo }: { photo: Photo } = $props();
</script>

<img src={photo.src} alt={photo.alt}
	style:--position={photo.position} style:--mobile-position={photo.mobilePosition} />

<style>
	img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: var(--position, center);
		border-radius: var(--radius-medium);
	}

	@media (max-width: 54rem) {
		img {
			object-position: var(--mobile-position, var(--position, center));
		}
	}
</style>
