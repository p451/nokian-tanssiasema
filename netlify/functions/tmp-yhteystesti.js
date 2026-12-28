// Väliaikainen: testaa vain, vastaako postipalvelin Netlifystä. Ei tunnuksia, ei lähetyksiä. Poistetaan ennen julkaisua.
const net = require('net');
const tls = require('tls');
const probe = (host, port, secure) => new Promise((resolve) => {
  const started = Date.now();
  const done = (result) => { socket.destroy(); resolve({ host, port, ms: Date.now() - started, ...result }); };
  const socket = secure
    ? tls.connect({ host, port, servername: host, rejectUnauthorized: false })
    : net.connect({ host, port });
  socket.setTimeout(6000, () => done({ ok: false, error: 'TIMEOUT' }));
  socket.once('error', (e) => done({ ok: false, error: e.code || e.message }));
  socket.once('data', (d) => {
    const cert = secure ? socket.getPeerCertificate() : null;
    done({ ok: true, banner: d.toString().slice(0, 120).trim(), ...(secure && { certValid: socket.authorized, certError: String(socket.authorizationError || ''), certNames: (cert.subjectaltname || '').slice(0, 200) }) });
  });
});
exports.handler = async () => {
  const hosts = ['panel14.planeettaweb.fi', 'mail.nokiantanssiasema.fi'];
  const results = await Promise.all(hosts.flatMap((h) => [probe(h, 465, true), probe(h, 587, false)]).concat(probe('smtp-relay.brevo.com', 587, false)));
  return { statusCode: 200, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(results, null, 1) };
};
