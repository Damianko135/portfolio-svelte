<p>
	The servers at my internship were set up by hand: a package here, a config file there, and with
	some luck it was written down somewhere. I wanted them in code, so you can rebuild a server and
	review every change. Then comes the old question: which tool?
</p>
<h2>On paper Ansible won</h2>
<p>
	The first comparison was between Ansible, Chef, Salt and Puppet. Ansible won easily: no agent,
	plain YAML and you run it from CI. Puppet and Chef looked heavy, with an agent on every server and
	a server to go with it.
</p>
<h2>A different question</h2>
<p>Then I asked: what does this look like from a security point of view?</p>
<p>
	With Ansible one machine logs in to every server over SSH and changes it. So that machine holds
	the keys to everything. Whoever gets hold of it, or of its CI runner, has everything.
</p>
<p>
	With pull it is the other way around. Every server runs a small agent that fetches its own
	configuration and applies it. The central server never logs in anywhere. If someone gets in there,
	they can still hand out bad configuration, but there are no keys to the other servers, and every
	change goes through Git and review first.
</p>
<h2>It became OpenVox</h2>
<p>
	OpenVox is the community fork of Puppet. The agents fetch their configuration over TLS, without
	SSH. The configuration lives in an ordinary repo, and a merge is a deploy. With OpenVoxDB you can
	look up the state of every server, exactly what you want when something is broken. And the agents
	run in noop by default: they report what they would change, applying is a deliberate step.
</p>
