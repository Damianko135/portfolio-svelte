<script lang="ts">
	import Drawing from '#lib/Drawing.svelte';
</script>

<p>
	At my internship I wanted someone with an app to only have to push. No deploy button and no <code>
		kubectl
	</code>: what is in Git is the truth.
</p>
<h2>From push to URL</h2>
<p>
	The name of your repo is the name and address of your app. After a push the pipeline builds your <code>
		Dockerfile
	</code> and writes the new image tag back to the repo. Argo CD sees that commit and rolls out the app
	with one shared Helm chart. You get a TLS certificate, a DNS name and network rules with it. After about
	five minutes it is live, and the result shows up as a tick on your own commit.
</p>
<figure class="wide">
	<Drawing name="push" />
</figure>
<p>You only do the first block yourself, the rest happens on its own.</p>
<h2>Building without extra privileges</h2>
<p>
	The CI runner is deliberately not privileged. That ruled out the usual ways to build images:
	Docker-in-Docker didn't start and rootless buildah failed on permissions. It became kaniko, which
	builds entirely in user space.
</p>
<h2>Off by default</h2>
<p>
	With a platform for several apps it is tempting to make a default stricter. Then someone's app
	breaks for a reason they didn't choose. So new features are off by default.
</p>
<p>Two things are required: a health endpoint, so a hung app gets noticed, and a fixed port.</p>
