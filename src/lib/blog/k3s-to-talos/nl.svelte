<script lang="ts">
	import NetworkDiagram from '#lib/NetworkDiagram.svelte';
</script>

<p>
	Op 28 december, midden in de kerstvakantie, heb ik het Git-platform van een hele opleiding naar
	een compleet nieuw cluster verhuisd. Dat klinkt als een slecht idee, maar het was eigenlijk het
	perfecte moment. Er was toch bijna niemand.
</p>
<p>Waarom ik dat wilde? Daarvoor moet ik even terug naar begin 2025.</p>
<h2>Het begon met één server</h2>
<p>
	Het backend-gilde had toen een eigen Gitea neergezet. Gewoon één server, voor het gilde zelf.
	Alleen wilden andere gildes ook wel meedoen, en daar was die server niet op gemaakt. Dus kwam de
	vraag of er iets kon komen voor de hele opleiding.
</p>
<p>
	Ik ben toen gaan vergelijken: GitLab, Forgejo, Gitea en nog een paar. Ook heb ik tien studenten
	gevraagd wat zij het liefst wilden, en niemand zei Gitea. Het is toch Gitea geworden. Sorry
	allemaal! Het is lekker licht, je workflows van GitHub werken er bijna altijd meteen, en er is een
	officiële Helm chart voor Kubernetes.
</p>
<h2>Kubernetes, maar dan de makkelijke</h2>
<p>
	Had het ook met Docker op één server gekund? Ja, en dat was een stuk makkelijker geweest. Maar we
	hadden net gezien wat er gebeurt als die ene server te klein wordt.
</p>
<p>
	Ik had alleen weinig zin om Kubernetes helemaal zelf in elkaar te zetten, dus ik heb letterlijk
	gezocht naar de makkelijke Kubernetes. Dan kom je uit bij K3s. Dat installeer je zo:
</p>
<pre><code>curl -sfL https://get.k3s.io | sh -</code></pre>
<p>
	Dat is echt alles. Nou ja, voor één server dan. Bij mij werden het er acht, aangemaakt met
	OpenTofu en ingericht met Ansible. Argo CD haalde daarna alles wat erop moest draaien uit Git.
</p>
<figure class="wide">
	<NetworkDiagram parts={['k3s-start']} />
	<figcaption class="text-muted-foreground mt-4 max-w-[65ch] text-sm">
		Eerst: alles in één VLAN. Namen en adressen zijn voorbeelden.
	</figcaption>
</figure>
<h2>En toen kwam er een netwerk bij</h2>
<p>
	Zolang alles in één VLAN stond, werkte het perfect. Maar het platform moest ook aan een openbaar
	netwerk komen te hangen, en toen werd het lastiger. Elke server kreeg een tweede netwerkkaart, en
	ik zat ineens nftables-regels te schrijven om het werkend te krijgen. Dat lukte, maar ik vond het
	veel te instabiel.
</p>
<p>
	Ondertussen kwam ook nog de ene na de andere kernel-vuln voorbij. Op je eigen laptop draai je een
	update en ben je klaar. Met acht servers waar andere mensen hun code op hebben staan, word je daar
	op een gegeven moment best moe van.
</p>
<figure class="wide">
	<NetworkDiagram parts={['k3s-infra']} />
	<figcaption class="text-muted-foreground mt-4 max-w-[65ch] text-sm">
		Met het openbare netwerk erbij.
	</figcaption>
</figure>
<h2>Een Linux waar je niet op kan inloggen</h2>
<p>
	Op mijn stage had ik al een cluster gebouwd met Talos. Dat is ook gewoon Linux, dus van
	kernel-vulns ben je niet ineens af. Maar verder zit er bijna niks in. Er is geen SSH en geen
	shell, je regelt alles via een API. Een update is per server één commando:
</p>
<pre><code
		>talosctl upgrade --nodes 192.0.2.10 \
  --image ghcr.io/siderolabs/installer:&lt;versie&gt;</code
	></pre>
<p>
	De server start opnieuw op met een vers systeem en je kan door naar de volgende. Dat wilde ik dus
	ook voor het Git-platform.
</p>
<p>
	Ook dat tweede netwerk ging hier een stuk makkelijker: dat staat nu gewoon in de config van de
	server, zonder dat Ansible er nog achteraan moet.
</p>
<figure class="wide">
	<NetworkDiagram parts={['talos-infra']} />
	<figcaption class="text-muted-foreground mt-4 max-w-[65ch] text-sm">Op Talos.</figcaption>
</figure>
<h2>Verhuizen</h2>
<p>
	Het nieuwe cluster heb ik eerst naast het oude gezet, op een tijdelijk adres. Zo kon ik testen
	terwijl iedereen die er nog was gewoon door kon werken. Toen het draaide, heeft een script de data
	overgezet en heb ik het echte adres omgehangen. Het platform is maar heel even weg geweest.
</p>
<figure class="wide">
	<NetworkDiagram parts={['talos-apps']} />
	<figcaption class="text-muted-foreground mt-4 max-w-[65ch] text-sm">
		Wat er nu op draait.
	</figcaption>
</figure>
<p>
	Natuurlijk ging niet alles vanzelf. De CI-runners waren vergeten wie ze waren en moesten opnieuw
	worden aangemeld. En één server van Garage, waar de bestanden in staan, kwam na een herstart niet
	meer terug. De andere servers zochten hem nog op zijn oude adres. Dat heb ik eerst lokaal
	nagebouwd, want op de echte opslag ga ik liever niet experimenteren.
</p>
<p>
	De dag erna heb ik de back-ups teruggezet, om te kijken of ze het ook echt deden. De database, de
	repo's en de bestanden kwamen er goed uit. Heb je zelf back-ups die je nog nooit hebt teruggezet?
	Probeer het eens, voordat je ze nodig hebt.
</p>
<h2>Eén ding snap ik nog steeds niet</h2>
<p>
	In dezelfde tijd werd op de opleiding zo'n beetje alles vervangen, van de firewall tot de
	switches. Ik wilde daar zo min mogelijk aan hoeven zitten, dus ik had er een eigen firewall-VM
	tussen gezet. Dat werd al snel traag, en later was het ineens een stuk sneller.
</p>
<p>
	Ik gok dat er met twee firewalls achter elkaar af en toe packets verdwenen, maar ik heb het nooit
	nagekeken. Heb jij een beter idee? <a href="mailto:contact@dkorver.nl">Mail me</a>, ik ben wel
	benieuwd.
</p>
<p>
	De oude K3s-versie staat trouwens nog <a
		href="https://github.com/Damianko135/gitea-k3s"
		target="_blank"
		rel="noopener"
	>
		op mijn GitHub
	</a>, als je wilt zien hoe het in elkaar zat.
</p>
