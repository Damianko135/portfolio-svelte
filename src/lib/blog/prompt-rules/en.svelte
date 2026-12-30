<script lang="ts">
	import Drawing from '#lib/Drawing.svelte';
</script>

<p>
	One lesson kept coming back in my agent factory. Telling a model "never do this" works most of the
	time. Most of the time just isn't enough for code that talks to network equipment. So every rule
	that matters became a check that a script runs, instead of a sentence a model reads.
</p>
<p>
	This is how a merge request gets through. If a check fails or the reviewer rejects it, it goes
	back to the coder.
</p>
<figure class="wide">
	<Drawing name="rules" />
</figure>
<h2>Checks that come from mistakes</h2>
<p>
	Every merge request goes through the same gate: linting, unit tests, a secret scan and a few more.
	Many of those exist because something really happened:
</p>
<ul>
	<li>
		A model twice leaked its own tool call into a file name. Now file names may only contain
		ordinary characters.
	</li>
	<li>
		Agents committed <code>.pyc</code> files and <code>main</code> went red. Build output is now blocked.
	</li>
	<li>A test tripped up the test runner. Now the job fails when the counts don't add up.</li>
	<li>An agent may never loosen a check to get its own merge request through.</li>
</ul>
<h2>The reviewer is a model too</h2>
<p>
	It got sharper instructions, each one after a mistake by the coder. A global switch that turns off
	TLS verification blocks. New parsers need tests. And a claim about a result needs the output with
	it. Every change was itself a merge request with a review.
</p>
<h2>The mistake that showed it</h2>
<p>
	At one point the coder added a made-up <code>ssh_config</code>, with claims about which algorithms
	old switches needed. It sounded plausible, confident and it was wrong. No prompt can list every
	way to be wrong. What catches this is the rule "show the output", plus a test on a real device.
</p>
