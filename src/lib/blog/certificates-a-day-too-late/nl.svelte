<script lang="ts">
	import CertTimeline from '#lib/CertTimeline.svelte';
</script>

<p>
	Op mijn stage hebben we een eigen CA draaien, step-ca. Daar halen services zelf hun certificaat
	op, net zoals je dat bij Let's Encrypt doet. Alleen zat het certificaat van GitLab steeds bijna
	aan zijn verloopdatum.
</p>
<h2>Twee defaults die niet samen gaan</h2>
<p>
	step-ca geeft certificaten uit die 30 dagen geldig zijn. Lekker kort. Maar acme.sh vernieuwt pas
	na 60 dagen, want dat past bij de 90 dagen van Let's Encrypt.
</p>
<p>
	Dan ben je dus 30 dagen te laat. Als het bijna verlopen is, vernieuwt acme.sh het nog wel, maar
	pas ongeveer een dag van tevoren. Het ging dus elke keer maar net goed.
</p>
<p>De oplossing is één optie:</p>
<pre><code>--days 20</code></pre>
<p>Nu vernieuwt hij na 20 dagen en heb je er nog 10 over. Naast elkaar ziet dat er zo uit:</p>
<figure class="wide">
	<CertTimeline />
</figure>
<h2>Niet met de hand</h2>
<p>
	Ik had ook gewoon de cronjob aan kunnen passen. In plaats daarvan werd dit de eerste echte klus
	voor OpenVox, waarmee we de config van de servers beheren. Die vraagt nu het certificaat aan,
	vernieuwt na 20 dagen en herlaadt de service. Zijn er minder dan 10 dagen over, dan forceert hij
	het. En heeft een andere server ook een certificaat nodig, dan is dat een paar regels.
</p>
