<script lang="ts">
	import NetworkDiagram from '#lib/NetworkDiagram.svelte';
	import Comparison from './Comparison.svelte';
</script>

<p>
	It started with a question from the backend guild: can we have our own Git platform? A place for
	code, with runners that build and test automatically. In the end it was rolled out to the whole
	degree programme. How many people would use it, and for what? No idea.
</p>

<h2>Couldn't this just have been Docker?</h2>
<p>
	Yes, and that would have been a lot simpler. But I didn't know how busy it would get, and it had
	to be able to grow. So Kubernetes it was.
</p>
<p>
	Then I literally searched for the easy Kubernetes, and ended up with K3s. That turned out to be
	fair: a few scripts and it was running. As a cluster it never really got in my way.
</p>

<h2>How it was put together</h2>
<p>
	OpenTofu created the virtual machines on Proxmox, Ansible did the installation, and Argo CD then
	kept everything in line with the repository. If you wanted to change something, you changed the
	code.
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
	second deliberately had no IP address. MetalLB announces only the platform's address there, and
	nftables lets through just the three ports that are needed, plus a small part of ICMP.
</p>
<p>
	Web traffic first passes Anubis, which stops scrapers. Git over SSH can't pass such a check, so
	that goes straight to Gitea. Want all the details? The full configuration is in
	<a href="https://github.com/Damianko135/gitea-k3s">my archive of the K3s version</a>.
</p>

<h2>Why I replaced it anyway</h2>
<p>
	K3s wasn't the problem. What was underneath it was: eight ordinary Linux servers, all of which you
	have to patch in time. And vulnerabilities are found in Linux regularly.
</p>
<p>
	Talos Linux takes a different approach. You can't log in to it, everything goes through an API,
	and it contains little that Kubernetes doesn't need. An update replaces the system in one go.
	Something can still be vulnerable, but there is far less that can be.
</p>
<p>
	I had already set up a Talos cluster in the lab at my internship. So I knew what I was getting
	into before a platform with users went on top of it.
</p>

<h2>What is different now</h2>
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

<h2>28 December: the move</h2>
<p>
	I did it during the Christmas holiday. Hardly anyone works then, so a longer outage wouldn't have
	bothered anybody.
</p>
<p>
	That margin was barely needed. The new cluster first ran next to the old one, on a temporary
	address. Once that worked, a script copied the data and the public address moved. The platform was
	unreachable only briefly.
</p>
<p>
	Two things didn't go by themselves. The runners had to register again. And a restarted Garage node
	didn't rejoin the storage cluster, because the other nodes had remembered its old address. I
	reproduced that locally first, and then fixed it.
</p>
<p>
	The improvements came only after everything was running: the repositories to CephFS, a second
	Gitea replica and a Valkey that survives a failure.
</p>

<h2>Do those backups actually work?</h2>
<p>
	A day later I restored them: the database, the Git repositories (checked with <code>
		git fsck
	</code>) and the object storage. I learned something right away: an older PostgreSQL version
	refuses the backup of a newer one. That is now in the recovery instructions.
</p>
<p>
	What I haven't done yet is start a complete Gitea on top of that restored data. I expect it to
	work, but it isn't proven. And the whole cluster runs on one physical Proxmox host. If that fails,
	all those replicas don't help.
</p>

<h2>Would I do it differently now?</h2>
<p>
	Not much. Everything around the platform was being replaced in the meantime, from the firewall to
	the switches. So I started with a firewall of my own as a virtual machine, to touch the
	programme's firewall as little as possible.
</p>
<p>
	That soon became a performance problem, because all traffic now went through two firewalls in a
	row. Later it suddenly became noticeably faster. I suspect packets were being lost along the way,
	but I never measured it. Next time I would.
</p>
