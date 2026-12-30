<script lang="ts">
	import FactoryGraph from '#lib/FactoryGraph.svelte';
</script>

<p>
	We wanted a self-hosted AI as a lab assistant. An assistant like that needs tools, and those have
	to be built, upgraded and looked after. It was also a nice thing to work on during my internship.
	So I set up an agent factory.
</p>
<h2>First say why</h2>
<p>
	I set it up as a kind of triage. An agent doesn't just build a tool, it first says what it wants
	the tool for. That makes the requirements a lot clearer. And before long we have those tools for
	ourselves too, or for a different kind of application.
</p>
<p>
	After that the factory got to work setting everything up and doing things by itself: small tools
	for the network equipment that are only allowed to read. The agents wrote them, reviewed each
	other's work, tested it and merged it. In the first two weeks that came to about 150 merge
	requests and 180 issues. A human decides policy.
</p>
<h2>Roles, not one big agent</h2>
<p>
	There is a coder, a reviewer, a tester, a few roles that look after the issues and the factory
	itself, and a supervisor that keeps an eye on things. The agents never call each other. You can
	see that in the drawing below. A script runs on a timer and passes the work along: it posts the
	review, sets labels and only merges after checking every condition itself. An agent never merges
	its own work, and "pushed" only counts when the latest commit really changed.
</p>
<figure class="wide">
	<FactoryGraph label="Six roles, each connected only to the script in the middle" />
	<figcaption class="text-muted-foreground mt-4 text-center text-sm">
		Everything goes through the script. You can drag the blocks around.
	</figcaption>
</figure>
<h2>Models</h2>
<p>
	Most roles run locally, on one machine with 128 GB of unified memory. The coder uses
	Qwen3-Coder-Next, the reviewer Gemma 4 31B. Only the supervisor uses an external model, Claude
	Opus. Reviewing is deliberately done by a different model family than coding, because the same
	model doesn't see its own blind spots.
</p>
<h2>Remembering</h2>
<p>
	Agents forget everything. The factory remembers through <code>LESSONS.md</code>: what went wrong
	and which rule came out of it. It is read on every run. When a merge request accidentally threw
	away 64 lessons, a check was added that fails any merge request removing lines from it.
</p>
<h2>What still runs</h2>
<p>
	On 17 December I paused the Paperclip agents. They were working past each other. The machine
	wasn't necessarily overloaded, but we weren't making good use of it. The Hermes agents just keep
	running.
</p>
