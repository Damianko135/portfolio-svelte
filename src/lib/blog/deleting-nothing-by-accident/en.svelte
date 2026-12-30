<script lang="ts">
	import Drawing from '#lib/Drawing.svelte';
</script>

<p>
	On the platform at my internship the list of repos is also the list of running apps. Argo CD
	creates an app for every repo with a configuration file. Handy, but a problem in GitLab then looks
	exactly like "all these apps were removed".
</p>
<h2>What went wrong</h2>
<p>
	The first push to a new app contained the whole history of the test app, including its
	configuration. The platform did exactly what it was told: it rolled out the new app on the test
	app's addresses. Four addresses then answered with a 503. The fix was in Git: remove the copied
	file.
</p>
<p>Since then an alert fires within ten minutes when two apps claim the same address.</p>
<h2>Removing is slow now</h2>
<p>
	What if GitLab briefly returns an empty list? By default Argo CD then deletes everything. Now it
	goes like this:
</p>
<figure class="wide">
	<Drawing name="delete" />
</figure>
<p>
	So an app that disappears from the list just keeps running at first. And if a lot seems to be gone
	at once, that is more likely an outage than someone cleaning up.
</p>
<h2>Rehearsed first</h2>
<p>
	I rehearsed this on a throwaway cluster first, and good thing too. One setting in the template,
	the <code>resources-finalizer</code>, turned out to override the protection and delete everything
	anyway.
</p>
