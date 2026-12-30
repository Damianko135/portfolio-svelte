<script lang="ts">
	import CertTimeline from '#lib/CertTimeline.svelte';
</script>

<p>
	My internship has its own certificate authority, step-ca. Services fetch their TLS certificate
	from it, the same way you would with Let's Encrypt. Only GitLab's certificate kept getting
	uncomfortably close to its expiry date.
</p>
<h2>The cause: two defaults</h2>
<p>
	step-ca issues certificates that are valid for 30 days. That is nice and short. acme.sh renews a
	certificate 60 days after it was issued. That fits the 90 days of Let's Encrypt.
</p>
<p>
	Put those two together and you renew 30 days after the certificate has expired. acme.sh does still
	renew when it is about to run out, but only at the last moment, about a day before. So every time
	it was a close call.
</p>
<p>The fix is one option:</p>
<pre><code>--days 20</code></pre>
<p>Now it renews after 20 days and there are 10 to spare. Side by side it looks like this:</p>
<figure class="wide">
	<CertTimeline />
</figure>
<h2>In code, not by hand</h2>
<p>
	I could have just changed the cronjob. Instead this became the first real job for OpenVox, which
	manages the configuration of the servers. It requests the certificate, renews after 20 days,
	reloads the service and forces a renewal when there are fewer than 10 days left. The next server
	that needs a certificate gets one with a few lines.
</p>
