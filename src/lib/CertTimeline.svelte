<script lang="ts">
	import { getLocale } from '#lib/paraglide/runtime.js';

	const nl = getLocale() === 'nl';
	const DAYS = 60;
	const pct = (day: number) => `${(day / DAYS) * 100}%`;

	const rows = [
		{
			label: nl ? 'Certificaat is 30 dagen geldig' : 'Certificate is valid for 30 days',
			day: 30,
			note: nl ? 'dag 30: verlopen' : 'day 30: expired'
		},
		{
			label: nl ? 'acme.sh wacht standaard 60 dagen' : 'acme.sh waits 60 days by default',
			day: 60,
			note: nl ? 'dag 60: te laat' : 'day 60: too late'
		},
		{
			label: nl ? 'Met --days 20' : 'With --days 20',
			day: 20,
			note: nl ? 'dag 20: vernieuwd, 10 over' : 'day 20: renewed, 10 to spare'
		}
	];
</script>

<div class="space-y-5">
	{#each rows as row (row.day)}
		<div>
			<p class="text-base font-medium">{row.label}</p>
			<div class="bg-muted mt-2 h-3 rounded-full">
				<div class="bg-primary h-3 rounded-full" style:width={pct(row.day)}></div>
			</div>
			<p class="text-muted-foreground mt-1 text-sm">{row.note}</p>
		</div>
	{/each}
</div>
