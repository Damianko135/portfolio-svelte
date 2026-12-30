<script lang="ts">
	import Drawing from '#lib/Drawing.svelte';
</script>

<p>
	De servers op mijn stage werden met de hand ingericht. Hier een package, daar een config-bestand,
	en met een beetje geluk stond het ergens opgeschreven. Ik wilde het in code hebben, zodat je een
	server opnieuw kan opbouwen en elke wijziging kan reviewen. En dan krijg je de bekende vraag:
	welke tool?
</p>
<h2>Op papier won Ansible</h2>
<p>
	Eerst zijn Ansible, Chef, Salt en Puppet naast elkaar gezet. Ansible won makkelijk: geen agent,
	gewoon YAML en je draait het vanuit CI. Puppet en Chef leken een stuk zwaarder, met een agent op
	elke server en nog een server erbij.
</p>
<h2>Wie mag waar inloggen?</h2>
<p>
	Toen heb ik gevraagd hoe het eruitziet als je er met een security-bril naar kijkt. Let vooral op
	welke kant de pijlen op wijzen.
</p>
<figure class="wide grid gap-10 md:grid-cols-2">
	<div>
		<p class="mb-4 text-center font-semibold">Push (Ansible, SSH)</p>
		<Drawing name="ssh" />
	</div>
	<div>
		<p class="mb-4 text-center font-semibold">Pull (OpenVox, TLS)</p>
		<Drawing name="pull" />
	</div>
</figure>
<p>
	Met Ansible logt één machine via SSH in op al je servers. Die heeft dus de sleutels van alles.
	Heeft iemand die machine of de CI-runner te pakken, dan heeft die alles.
</p>
<p>
	Met pull is het andersom. Op elke server draait een kleine agent die zelf zijn config ophaalt. De
	centrale server logt nergens in. Komt daar iemand binnen, dan kan die nog steeds foute config
	uitdelen, maar er liggen geen sleutels van de andere servers. En alles gaat eerst door Git en een
	review.
</p>
<h2>Het werd OpenVox</h2>
<p>
	OpenVox is de community-fork van Puppet. De agents halen hun config op via TLS, dus zonder SSH. De
	config staat in een gewone repo en een merge is meteen een deploy. Met OpenVoxDB kan je zien hoe
	elke server ervoor staat, en dat is precies wat je wilt als er iets stuk is. De agents staan
	standaard op noop: ze zeggen wat ze zouden veranderen, en het echt doorvoeren doe je bewust.
</p>
