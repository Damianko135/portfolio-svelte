<script lang="ts">
	import Drawing from '#lib/Drawing.svelte';
</script>

<p>
	Op mijn stage wilde ik dat je voor het deployen van een app alleen hoeft te pushen. Geen
	deploy-knop en geen <code>kubectl</code>. Wat in Git staat, dat draait.
</p>
<h2>Van push naar URL</h2>
<p>
	De naam van je repo is ook de naam en het adres van je app. Na een push bouwt de pipeline je <code>
		Dockerfile
	</code> en zet de nieuwe image-tag terug in de repo. Argo CD ziet die commit en rolt de app uit met
	een Helm chart die alle apps delen. Je krijgt er meteen een certificaat, een DNS-naam en network policies
	bij. Na een minuut of vijf staat het live, en je ziet een vinkje bij je eigen commit.
</p>
<figure class="wide">
	<Drawing name="push" />
</figure>
<p>Zelf doe je alleen het eerste blokje, de rest gaat vanzelf.</p>
<h2>Bouwen zonder extra rechten</h2>
<p>
	De CI-runner draait expres niet privileged. Daardoor vielen de normale manieren om images te
	bouwen af: Docker-in-Docker startte niet en rootless buildah liep vast op rechten. Het is kaniko
	geworden, dat alles in user space doet.
</p>
<h2>Standaard uit</h2>
<p>
	Met meerdere apps op een platform wil je weleens iets strenger zetten. Alleen gaat dan iemands app
	stuk door iets waar die zelf niet voor gekozen heeft. Daarom staat alles wat nieuw is standaard
	uit.
</p>
<p>
	Twee dingen moeten wel: een health endpoint, zodat je het merkt als een app vastloopt, en een
	vaste poort.
</p>
