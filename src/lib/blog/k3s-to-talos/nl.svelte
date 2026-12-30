<script lang="ts">
	import NetworkDiagram from '#lib/NetworkDiagram.svelte';
	import Comparison from './Comparison.svelte';
</script>

<p>
	Het begon met een vraag van het backend-gilde: kunnen we een eigen Git-platform krijgen? Een plek
	voor code, met runners die automatisch bouwen en testen. Uiteindelijk is het uitgerold voor de
	hele opleiding. Hoeveel mensen het zouden gebruiken, en waarvoor? Geen idee.
</p>

<h2>Had dit ook gewoon in Docker gekund?</h2>
<p>
	Ja, en dat was een stuk eenvoudiger geweest. Maar ik wist niet hoe druk het zou worden, en het
	moest kunnen meegroeien. Dus werd het Kubernetes.
</p>
<p>
	Toen heb ik letterlijk gezocht naar de makkelijke Kubernetes, en kwam ik uit bij K3s. Dat klopte
	ook wel: een paar scripts en het draaide. Als cluster heeft het me nooit echt in de weg gezeten.
</p>

<h2>Zo zat het in elkaar</h2>
<p>
	OpenTofu maakte de virtuele machines aan op Proxmox, Ansible deed de installatie en Argo CD hield
	daarna alles gelijk aan de repository. Wilde je iets veranderen, dan veranderde je de code.
</p>
<figure class="wide">
	<NetworkDiagram />
	<figcaption class="text-muted-foreground mt-4 max-w-[65ch] text-sm">
		De groene lijn is een gewoon HTTPS-verzoek. Namen en adressen zijn voorbeelden, de opbouw is die
		van de laatste K3s-versie.
	</figcaption>
</figure>
<p>
	Elke node had twee netwerkkaarten: één op het interne netwerk en één op het openbare. Die tweede
	kreeg bewust geen IP-adres. MetalLB kondigt daar alleen het adres van het platform aan, en
	nftables laat alleen de drie poorten door die nodig zijn, plus een klein deel van ICMP.
</p>
<p>
	Webverkeer komt eerst langs Anubis, dat scrapers tegenhoudt. Git over SSH kan niet door zo'n
	controle, dus dat gaat rechtstreeks naar Gitea. Wil je het naadje van de kous weten? De hele
	configuratie staat in
	<a href="https://github.com/Damianko135/gitea-k3s">mijn archief van de K3s-versie</a>.
</p>

<h2>Waarom ik het toch heb vervangen</h2>
<p>
	K3s was het probleem niet. Wat eronder zat wel: acht gewone Linux-servers, die je allemaal op tijd
	moet patchen. En in Linux worden geregeld kwetsbaarheden gevonden.
</p>
<p>
	Talos Linux pakt dat anders aan. Je kunt er niet op inloggen, alles gaat via een API, en er staat
	weinig op wat Kubernetes niet nodig heeft. Een update vervangt het systeem in één keer. Er kan nog
	steeds iets lek zijn, maar er is veel minder om lek te zijn.
</p>
<p>
	In het lab van mijn stage had ik al een Talos-cluster opgezet. Ik wist dus waar ik aan begon
	voordat er een platform met gebruikers op kwam.
</p>

<h2>Wat er nu anders is</h2>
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

<h2>28 december: de overstap</h2>
<p>
	Ik deed het in de kerstvakantie. Dan werkt er bijna niemand, dus als het platform er langer uit
	zou liggen, had niemand daar last van.
</p>
<p>
	Dat bleek nauwelijks nodig. Het nieuwe cluster stond eerst naast het oude, op een tijdelijk adres.
	Toen dat werkte, kopieerde een script de gegevens en verhuisde het openbare adres. Het platform
	was maar kort onbereikbaar.
</p>
<p>
	Twee dingen gingen niet vanzelf. De runners moesten zich opnieuw aanmelden. En een herstarte
	Garage-node kwam niet terug in het opslagcluster, omdat de andere nodes zijn oude adres hadden
	onthouden. Dat heb ik eerst lokaal nagebootst en daarna opgelost.
</p>
<p>
	Pas toen alles draaide, kwamen de verbeteringen: de repositories naar CephFS, een tweede
	Gitea-replica en een Valkey die uitval opvangt.
</p>

<h2>Werken die back-ups eigenlijk?</h2>
<p>
	Een dag later heb ik ze teruggezet: de database, de Git-repositories (gecontroleerd met
	<code>git fsck</code>) en de objectopslag. Daar leerde ik meteen iets van: een oudere
	PostgreSQL-versie weigert de back-up van een nieuwere. Dat staat nu in de herstelinstructie.
</p>
<p>
	Wat ik nog niet heb gedaan, is een complete Gitea starten bovenop die teruggezette gegevens. Ik
	verwacht dat het werkt, maar bewezen is het niet. En het hele cluster draait op één fysieke
	Proxmox-host. Valt die uit, dan helpen al die replica's niet.
</p>

<h2>Zou ik het nu anders doen?</h2>
<p>
	Niet veel. Rond het platform werd ondertussen alles vervangen, van de firewall tot de switches.
	Daarom begon ik met een eigen firewall als virtuele machine, zodat ik zo min mogelijk aan die van
	de opleiding hoefde te zitten.
</p>
<p>
	Dat werd al snel een prestatieprobleem, want al het verkeer ging nu door twee firewalls achter
	elkaar. Later werd het ineens merkbaar sneller. Ik vermoed dat er onderweg pakketten verloren
	gingen, maar ik heb het nooit gemeten. Dat zou ik de volgende keer dus wel doen.
</p>
