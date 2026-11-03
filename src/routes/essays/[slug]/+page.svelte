<script lang="ts">
	import EssayArticle from '$lib/components/EssayArticle.svelte';

	let { data } = $props();
</script>

<EssayArticle essay={data.essay} />
