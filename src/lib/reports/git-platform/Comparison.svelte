<script lang="ts">
	interface Props {
		caption: string;
		head: [string, string, string];
		rows: [string, string, string][];
	}
	let { caption, head, rows }: Props = $props();
</script>

<table class="wide w-full text-left text-base max-md:block">
	<caption class="text-muted-foreground pb-3 text-left text-sm max-md:block">
		{caption}
	</caption>
	<thead class="max-md:sr-only">
		<tr class="border-foreground border-b">
			{#each head as cell (cell)}<th class="py-2 pr-6 font-semibold">{cell}</th>{/each}
		</tr>
	</thead>
	<tbody class="max-md:block">
		{#each rows as [part, before, after] (part)}
			<tr class="border-border border-b align-top max-md:block max-md:py-4">
				<th scope="row" class="py-3 pr-6 font-semibold max-md:block max-md:py-0">{part}</th>
				<td class="py-3 pr-6 max-md:block max-md:py-0">
					<span class="text-muted-foreground md:hidden">{head[1]}:{' '}</span>{before}
				</td>
				<td class="py-3 max-md:block max-md:py-0">
					<span class="text-muted-foreground md:hidden">{head[2]}:{' '}</span>{after}
				</td>
			</tr>
		{/each}
	</tbody>
</table>
