<script lang="ts">
	import NetworkDiagram from '#lib/NetworkDiagram.svelte';
</script>

<p>
	On 28 December, right in the middle of the Christmas holiday, I moved the Git platform of a whole
	degree programme to a completely new cluster. That sounds like a bad idea, but it was actually the
	perfect moment. Hardly anyone was around anyway.
</p>
<p>Why did I want to? For that I have to go back to early 2025.</p>
<h2>It started with one server</h2>
<p>
	Back then the backend guild had set up its own Gitea. Just one server, for the guild itself. But
	other guilds wanted to join in, and that server wasn't made for that. So the question came up
	whether there could be something for the whole programme.
</p>
<p>
	I started comparing: GitLab, Forgejo, Gitea and a few more. I also asked ten students what they
	would like best, and nobody said Gitea. It became Gitea anyway. Sorry, everyone! It's nice and
	light, your GitHub workflows almost always work right away, and there's an official Helm chart for
	Kubernetes.
</p>
<h2>Kubernetes, but the easy one</h2>
<p>
	Could it have been Docker on one server? Yes, and that would have been a lot easier. But we had
	just seen what happens when that one server gets too small.
</p>
<p>
	I just didn't feel like putting Kubernetes together all by myself, so I literally searched for the
	easy Kubernetes. That gets you to K3s. You install it like this:
</p>
<pre><code>curl -sfL https://get.k3s.io | sh -</code></pre>
<p>
	That really is all. Well, for one server. I ended up with eight, created with OpenTofu and set up
	with Ansible. Argo CD then pulled everything that had to run on them from Git.
</p>
<figure class="wide">
	<NetworkDiagram parts={['k3s-start']} />
	<figcaption class="text-muted-foreground mt-4 max-w-[65ch] text-sm">
		First: everything in one VLAN. Names and addresses are examples.
	</figcaption>
</figure>
<h2>And then there was another network</h2>
<p>
	As long as everything was in one VLAN, it worked perfectly. But the platform also had to be
	connected to a public network, and that's when it got harder. Every server got a second network
	card, and suddenly I was writing nftables rules to make it work. I got there, but I found it way
	too unstable.
</p>
<p>
	Meanwhile one kernel vuln after another kept coming by. On your own laptop you run an update and
	you're done. With eight servers that hold other people's code, you do get a bit tired of that at
	some point.
</p>
<figure class="wide">
	<NetworkDiagram parts={['k3s-infra']} />
	<figcaption class="text-muted-foreground mt-4 max-w-[65ch] text-sm">
		With the public network added.
	</figcaption>
</figure>
<h2>A Linux you can't log in to</h2>
<p>
	At my internship I had already built a cluster with Talos. That's just Linux too, so you're not
	suddenly rid of kernel vulns. But there's almost nothing else in it. There's no SSH and no shell,
	you do everything through an API. An update is one command per server:
</p>
<pre><code
		>talosctl upgrade --nodes 192.0.2.10 \
  --image ghcr.io/siderolabs/installer:&lt;version&gt;</code
	></pre>
<p>
	The server restarts with a fresh system and you can move on to the next one. So I wanted that for
	the Git platform too.
</p>
<p>
	That second network was a lot easier here too: it is now simply part of the server’s config,
	without Ansible having to come along afterwards.
</p>
<figure class="wide">
	<NetworkDiagram parts={['talos-infra']} />
	<figcaption class="text-muted-foreground mt-4 max-w-[65ch] text-sm">On Talos.</figcaption>
</figure>
<h2>Moving</h2>
<p>
	I first put the new cluster next to the old one, on a temporary address. That way I could test
	while anyone still around could just keep working. Once it was running, a script moved the data
	and I switched over the real address. The platform was only gone for a very short time.
</p>
<figure class="wide">
	<NetworkDiagram parts={['talos-apps']} />
	<figcaption class="text-muted-foreground mt-4 max-w-[65ch] text-sm">
		What runs on it now.
	</figcaption>
</figure>
<p>
	Of course not everything went by itself. The CI runners had forgotten who they were and had to be
	registered again. And one server of Garage, which stores the files, didn't come back after a
	restart. The other servers were still looking for it at its old address. I rebuilt that locally
	first, because I'd rather not experiment on the real storage.
</p>
<p>
	The day after, I restored the backups to see if they really worked. The database, the repos and
	the files came out fine. Do you have backups you've never restored? Give it a try, before you need
	them.
</p>
<h2>One thing I still don't get</h2>
<p>
	Around the same time pretty much everything at the programme was being replaced, from the firewall
	to the switches. I wanted to touch that as little as possible, so I had put my own firewall VM in
	between. That soon got slow, and later it was suddenly a lot faster.
</p>
<p>
	My guess is that with two firewalls in a row some packets went missing now and then, but I never
	checked. Got a better idea? <a href="mailto:contact@dkorver.nl">Mail me</a>, I'm curious.
</p>
<p>
	The old K3s version is still <a
		href="https://github.com/Damianko135/gitea-k3s"
		target="_blank"
		rel="noopener"
	>
		on my GitHub
	</a>, by the way, if you want to see how it was put together.
</p>
