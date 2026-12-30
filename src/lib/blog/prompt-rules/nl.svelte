<script lang="ts">
	import Drawing from '#lib/Drawing.svelte';
</script>

<p>
	Bij mijn agent-factory kwam ik steeds op hetzelfde uit. Als je tegen een model zegt "doe dit
	nooit", gaat dat meestal goed. Alleen is meestal niet genoeg bij code die met netwerkapparatuur
	praat. Dus elke regel die er echt toe doet, is nu een check in een script, en niet alleen een zin
	in een prompt.
</p>
<p>
	Zo gaat een merge request er doorheen. Faalt een check of keurt de reviewer het af, dan gaat het
	terug naar de coder.
</p>
<figure class="wide">
	<Drawing name="rules" />
</figure>
<h2>Checks die uit fouten komen</h2>
<p>
	Elke merge request gaat door dezelfde checks: linten, unit tests, een secret scan en nog een paar.
	Een deel daarvan bestaat omdat het echt een keer misging:
</p>
<ul>
	<li>
		Een model heeft twee keer zijn eigen tool-call in een bestandsnaam gezet. Nu mogen daar alleen
		nog normale tekens in.
	</li>
	<li>
		Agents committeten <code>.pyc</code>-bestanden en <code>main</code> werd rood. Build-output wordt
		nu geblokkeerd.
	</li>
	<li>
		De testrunner raakte in de war van de output van een test. Nu faalt de job als de aantallen niet
		kloppen.
	</li>
	<li>Een agent mag nooit een check versoepelen om zijn eigen merge request erdoor te krijgen.</li>
</ul>
<h2>De reviewer is ook een model</h2>
<p>
	Die heeft steeds strengere instructies gekregen, telkens als de coder iets fout deed. Zet iemand
	overal de TLS-controle uit, dan komt dat er niet door. Nieuwe parsers moeten tests hebben. En als
	je zegt dat iets werkt, moet de output erbij. Elke aanpassing was zelf ook weer een merge request
	met een review.
</p>
<h2>Het ssh_config-verhaal</h2>
<p>
	Op een gegeven moment had de coder een <code>ssh_config</code> verzonnen, met een heel verhaal over
	welke algoritmes oude switches nodig hebben. Klonk goed, heel zeker van zichzelf, en het klopte niet.
	Je kan nooit in een prompt zetten wat er allemaal fout kan gaan. Wat hier wel tegen helpt: laat de output
	zien, en test het op een echt apparaat.
</p>
