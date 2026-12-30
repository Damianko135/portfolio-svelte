<script lang="ts">
	import Drawing from '#lib/Drawing.svelte';
</script>

<p>
	Op het platform van mijn stage is de lijst met repo's ook de lijst met apps die draaien. Argo CD
	maakt een app voor elke repo met zo'n config-bestand. Handig, alleen ziet een probleem in GitLab
	er dan precies hetzelfde uit als "al deze apps zijn weg".
</p>
<h2>Wat er misging</h2>
<p>
	Met de eerste push naar een nieuwe app ging de hele geschiedenis van de test-app mee, ook de
	config. Het platform deed gewoon wat er stond en zette de nieuwe app op de adressen van de
	test-app. Vier adressen gaven daarna een 503. Het bestand weghalen in Git was genoeg om het te
	fixen.
</p>
<p>Nu krijgen we binnen tien minuten een alert als twee apps hetzelfde adres gebruiken.</p>
<h2>Verwijderen gaat nu langzaam</h2>
<p>
	Wat als GitLab heel even een lege lijst teruggeeft? Standaard gooit Argo CD dan alles weg. Nu gaat
	het zo:
</p>
<figure class="wide">
	<Drawing name="delete" />
</figure>
<p>
	Een app die uit de lijst verdwijnt, blijft dus eerst gewoon draaien. En lijkt er heel veel
	tegelijk weg, dan is dat eerder een storing dan dat iemand aan het opruimen is.
</p>
<h2>Eerst geoefend</h2>
<p>
	Ik heb dit eerst op een testcluster geprobeerd, en dat was maar goed ook. Eén instelling, de <code>
		resources-finalizer
	</code>, ging gewoon over die bescherming heen en gooide alles alsnog weg.
</p>
