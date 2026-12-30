<script lang="ts">
	import NetworkDiagram from '#lib/NetworkDiagram.svelte';
	import Comparison from './Comparison.svelte';
</script>

<h2>The question</h2>
<p>
	The backend guild wanted a Git platform of its own. It had to be a place for code, with runners
	that build and test automatically, and it was rolled out to the whole degree programme. How many
	people would use it, and for what, was impossible to say beforehand.
</p>

<h2>Why Kubernetes, and why K3s</h2>
<p>
	Docker on a single server would have been the simpler route. I still chose Kubernetes, because the
	platform was for a whole programme, the load was unknown and it had to be able to grow.
</p>
<p>
	I found K3s by searching for the easy Kubernetes. That is how people often describe it, and it was
	true: a few scripts installed it, and as a cluster it never really got in the way.
</p>

<h2>How the K3s version was put together</h2>
<p>
	OpenTofu created the virtual machines on Proxmox, Ansible ran the installation, and Argo CD then
	kept everything in line with the repository. To change something, you changed the code.
</p>
<figure class="wide">
	<NetworkDiagram />
	<figcaption class="text-muted-foreground mt-4 max-w-[65ch] text-sm">
		The green line is an ordinary HTTPS request. Names and addresses are examples; the structure is
		that of the final K3s version.
	</figcaption>
</figure>
<p>
	Every node had two network cards: one on the internal network and one on the public network. The
	second deliberately had no IP address. MetalLB announces only the platform's address there, and an
	nftables ruleset admits just the three ports that are needed, plus a small part of ICMP.
</p>
<p>
	Web traffic first passes Anubis, which stops automated scrapers. Git over SSH cannot pass such a
	check and goes straight to Gitea. The full configuration is in
	<a href="https://github.com/Damianko135/gitea-k3s">my archive of the K3s version</a>.
</p>

<h2>Why I moved anyway</h2>
<p>
	The problem was underneath K3s. Every node was an ordinary Linux server, and vulnerabilities are
	found in Linux regularly. Patching eight machines in time became a worry of its own.
</p>
<p>
	Talos Linux takes a different approach. The operating system can only be managed through an API:
	you cannot log in to it, and it contains little that Kubernetes does not need. Fewer parts means
	fewer vulnerabilities, and an update replaces the system in one go. That does not make it free of
	vulnerabilities.
</p>
<p>
	I had already set up a Talos cluster in the lab at my internship. So I knew how it worked before I
	trusted it with a platform that had users.
</p>

<h2>What changed</h2>
<Comparison
	caption="OpenTofu, Argo CD, Traefik, MetalLB, Anubis and Garage stayed."
	head={['Part', 'K3s', 'Talos']}
	rows={[
		['Managing the nodes', 'SSH, Ansible and scripts', 'Only through the Talos API'],
		['Nodes', '3 control planes, 5 workers', '3 control planes, 3 workers'],
		['Gitea', '1 replica', '2 replicas on different workers'],
		['Git repositories', 'Disk of a single node', 'CephFS, three copies'],
		['PostgreSQL', '2 instances with pgpool', '3 instances with CloudNativePG'],
		['Valkey', 'Cluster of 6 pods', 'Sentinel behind HAProxy']
	]}
/>

<h2>The move</h2>
<p>
	The move took place on 28 December 2026. Hardly anyone works during the Christmas holiday, so a
	longer outage would not have bothered anyone.
</p>
<p>
	That margin was barely needed. The Talos cluster first ran next to the K3s cluster, on a temporary
	address. Only once that worked did a script copy the data and did the public address move. The
	platform was unreachable only briefly.
</p>
<p>
	It was not entirely flawless. The runners had to register again after the move. And a restarted
	Garage node did not rejoin the storage cluster, because the other nodes remembered its old
	address. I reproduced that locally first, and then fixed it.
</p>
<p>
	The improvements came only after everything was running: the repositories to CephFS, a second
	Gitea replica and a Valkey that survives a failure.
</p>

<h2>What has been tested</h2>
<p>
	On 29 December I restored the backups: the database, the Git repositories and the object storage.
	I then checked the repositories with <code>git fsck</code>. It paid off at once: an older
	PostgreSQL version refuses the backup of a newer one. That is now in the recovery instructions.
</p>
<p>
	What I have not tested yet is starting a complete Gitea on top of that restored data. Until then a
	full recovery is plausible, but not proven.
</p>

<h2>Where the limits are</h2>
<p>
	The whole cluster runs on one physical Proxmox host. Several replicas and three copies cover the
	loss of a virtual machine, but not of the host itself. If that fails, everything stops.
</p>

<h2>What I would do differently</h2>
<p>
	Not much, and that is partly because of the environment. Everything around the platform was being
	replaced, from the firewall to the switches. So I started with a firewall of my own as a virtual
	machine, to change as little as possible in the one that belonged to the programme.
</p>
<p>
	That choice had a price. Traffic now passed two firewalls in a row, and that soon became a
	performance problem. Later it became noticeably faster. I suspect packets were being lost along
	the way, but I never measured it. So it is no more than a suspicion.
</p>
