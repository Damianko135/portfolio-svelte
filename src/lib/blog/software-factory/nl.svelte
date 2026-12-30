<script lang="ts">
	import FactoryGraph from '#lib/FactoryGraph.svelte';
</script>

<p>
	We wilden een self-hosted AI als lab-assistent. Zo'n assistent heeft tools nodig, en iemand moet
	die bouwen en bijhouden. Het was ook gewoon iets leuks om op mijn stage mee bezig te zijn. Dus heb
	ik een agent-factory opgezet.
</p>
<h2>Eerst zeggen waarom</h2>
<p>
	Ik heb het opgezet als een soort triage. Een agent gaat niet meteen bouwen, maar zegt eerst waarom
	die de tool wil hebben. Dan worden de eisen een stuk duidelijker. En die tools kunnen we straks
	ook zelf gebruiken, of in een heel andere applicatie.
</p>
<p>
	Daarna is de factory zelf aan de slag gegaan met alles opzetten. Het gaat om kleine tools voor de
	netwerkapparatuur, die alleen mogen lezen. De agents schreven ze, reviewden elkaars werk, testten
	het en mergeden. In de eerste twee weken waren dat zo'n 150 merge requests en 180 issues. Wat wel
	en niet mag, bepaalt een mens.
</p>
<h2>Meerdere rollen</h2>
<p>
	Er is een coder, een reviewer, een tester, een paar die de issues en de factory zelf bijhouden, en
	een supervisor die meekijkt. De agents praten niet direct met elkaar. Dat zie je in de tekening
	hieronder. Een script draait op een timer en schuift het werk door: het plaatst de review, zet
	labels en merget pas als het zelf alles heeft nagelopen. Een agent merget dus nooit zijn eigen
	werk. En "gepusht" telt pas als er echt een nieuwe commit staat.
</p>
<figure class="wide">
	<FactoryGraph
		label="Zes rollen die allemaal alleen met het script in het midden verbonden zijn"
	/>
	<figcaption class="text-muted-foreground mt-4 text-center text-sm">
		Alles loopt via het script. Je kan de blokjes verslepen.
	</figcaption>
</figure>
<h2>Modellen</h2>
<p>
	Bijna alles draait lokaal, op één machine met 128 GB unified memory. De coder gebruikt
	Qwen3-Coder-Next, de reviewer Gemma 4 31B. Alleen de supervisor gebruikt een extern model, Claude
	Opus. De reviewer is expres een ander model dan de coder, want een model ziet zijn eigen blinde
	vlekken niet.
</p>
<h2>Onthouden</h2>
<p>
	Agents vergeten alles. Daarom is er <code>LESSONS.md</code>: wat er misging en welke regel daaruit
	kwam. Dat wordt elke run gelezen. Een keer gooide een merge request per ongeluk 64 lessen weg.
	Sindsdien faalt elke merge request die daar regels uit haalt.
</p>
<h2>Wat er nu nog draait</h2>
<p>
	Op 17 december heb ik de Paperclip-agents gepauzeerd. Ze werkten langs elkaar heen. De machine was
	niet per se overbelast, maar we haalden er niet uit wat erin zat. De Hermes-agents draaien gewoon
	door.
</p>
