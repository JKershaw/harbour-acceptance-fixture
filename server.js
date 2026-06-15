// Tiny zero-dependency HTTP server using only Node built-ins.
// Installed by the Harbour OS acceptance suite's @network GitHub git-install
// gate (HAR-645). It binds the PORT the OS allocates and listens long enough
// for the OS to detect server-ready and auto-open a preview window — proving a
// real public repo clones, installs, and *launches* end-to-end.
const http = require('node:http');

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('harbour-acceptance-fixture ok\n');
});

server.listen(port, () => {
  // The OS port bridge keys server-ready off a real listen; this log line is
  // also a human-readable marker in the process output buffer.
  console.log(`[harbour-acceptance-fixture] Listening on port ${port}`);
});
