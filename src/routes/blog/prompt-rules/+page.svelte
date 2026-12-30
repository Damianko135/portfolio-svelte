<script lang="ts">
	import BlogPost from '#lib/BlogPost.svelte';
	import Nl from '#lib/blog/prompt-rules/nl.svelte';
	import En from '#lib/blog/prompt-rules/en.svelte';
</script>

<BlogPost slug="prompt-rules" nl={Nl} en={En} />
