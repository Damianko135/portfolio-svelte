<script lang="ts">
	import NetworkDiagram from '#lib/NetworkDiagram.svelte';
	import Pending from '#lib/Pending.svelte';
	import Comparison from './Comparison.svelte';
</script>

<h2>De vraag</h2>
<p>
	Het backend-gilde wilde een eigen Git-platform. Het moest een plek worden voor code, met runners
	die automatisch bouwen en testen, en het is uitgerold voor de hele opleiding. Hoeveel mensen het
	zouden gebruiken, en waarvoor, was vooraf niet te zeggen.
</p>

<h2>Waarom Kubernetes, en waarom K3s</h2>
<p>
	Docker op één server was de eenvoudigere route geweest. Ik koos toch voor Kubernetes, omdat het
	platform voor een hele opleiding was, de belasting onbekend was en het moest kunnen meegroeien.
</p>
<p>
	K3s vond ik door te zoeken naar de makkelijke Kubernetes. Zo wordt het vaak omschreven, en dat
	klopte: het liet zich met een paar scripts installeren en heeft als cluster niet echt in de weg
	gezeten.
</p>

<h2>Hoe de K3s-versie in elkaar zat</h2>
<p>
	OpenTofu maakte de virtuele machines aan op Proxmox, Ansible voerde de installatie uit en Argo CD
	hield daarna alles gelijk aan de repository. Wie iets wilde veranderen, veranderde de code.
</p>
<figure class="wide">
	<NetworkDiagram />
	<figcaption class="text-muted-foreground mt-4 max-w-[65ch] text-sm">
		De groene lijn is een gewoon HTTPS-verzoek. Namen en adressen zijn voorbeelden, de opbouw is die
		van de laatste K3s-versie.
	</figcaption>
</figure>
<p>
	Elke node had twee netwerkkaarten: één op het interne netwerk en één op het openbare. De tweede
	kreeg bewust geen IP-adres. MetalLB kondigt daarop alleen het adres van het platform aan, en een
	nftables-regelset laat alleen de drie poorten door die nodig zijn, plus een klein deel van ICMP.
</p>
<p>
	Webverkeer gaat eerst langs Anubis, dat geautomatiseerde scrapers tegenhoudt. Git over SSH kan
	niet door zo'n controle en gaat rechtstreeks naar Gitea. De volledige configuratie staat in
	<a href="https://github.com/Damianko135/gitea-k3s">mijn archief van de K3s-versie</a>.
</p>

<h2>Waarom ik toch overstapte</h2>
<p>
	Het probleem zat onder K3s. Elke node was een gewone Linux-server, en in Linux worden geregeld
	kwetsbaarheden gevonden. Op acht machines op tijd patchen werd een zorg op zich.
</p>
<p>
	Talos Linux pakt dat anders aan. Het besturingssysteem is alleen via een API te beheren: je kunt
	er niet op inloggen, en er staat weinig op wat Kubernetes niet nodig heeft. Minder onderdelen
	betekent minder kwetsbaarheden, en een update vervangt het systeem in één keer. Vrij van
	kwetsbaarheden is het daarmee niet.
</p>
<p>
	Ik had al een Talos-cluster opgezet in het lab van mijn stage. Ik wist dus hoe het werkte voordat
	ik er een platform met gebruikers aan toevertrouwde.
</p>

<h2>Wat er veranderde</h2>
<Comparison
	caption="OpenTofu, Argo CD, Traefik, MetalLB, Anubis en Garage zijn gebleven."
	head={['Onderdeel', 'K3s', 'Talos']}
	rows={[
		['Beheer van de nodes', 'SSH, Ansible en scripts', 'Alleen via de Talos-API'],
		['Nodes', '3 control planes, 5 workers', '3 control planes, 3 workers'],
		['Gitea', '1 replica', "2 replica's op verschillende workers"],
		['Git-repositories', 'Schijf van één node', 'CephFS, drie kopieën'],
		['PostgreSQL', '2 instanties met pgpool', '3 instanties met CloudNativePG'],
		['Valkey', 'Cluster van 6 pods', 'Sentinel achter HAProxy']
	]}
/>

<h2>De overstap</h2>
<p>
	De overstap was op 28 december 2026. In de kerstvakantie werkt bijna niemand, dus als het platform
	langer uit de lucht zou zijn, had niemand daar last van.
</p>
<Pending>wat er tijdens de overstap het meest misging, en hoe je dat hebt opgelost.</Pending>

<h2>Wat is getest</h2>
<p>
	Op 29 december heb ik de back-ups teruggezet: de database, de Git-repositories en de objectopslag.
	De gegevens zijn dus terug te halen. Wat ik nog niet heb getest, is een complete Gitea starten
	bovenop die teruggezette gegevens. Tot die tijd is een volledig herstel aannemelijk, maar niet
	bewezen.
</p>

<h2>Waar de grenzen liggen</h2>
<p>
	Het hele cluster draait op één fysieke Proxmox-host. Meerdere replica's en drie kopieën vangen de
	uitval van een virtuele machine op, maar niet die van de host zelf. Dan ligt alles stil.
</p>

<h2>Wat ik anders zou doen</h2>
<Pending>wat je bij een volgende keer anders zou aanpakken, en waarom.</Pending>
