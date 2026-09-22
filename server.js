// A one file web server, so there is something small and real to build and
// deploy. It reads PORT the way every app on FadeHost does.
const http = require('http');

const port = Number(process.env.PORT || 8080);
const started = new Date().toISOString();

http
  .createServer((request, response) => {
    if (request.url === '/health') {
      response.writeHead(200, { 'content-type': 'application/json' });
      response.end(JSON.stringify({ ok: true, started }));
      return;
    }

    response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    response.end(
      `<!doctype html><meta charset="utf-8"><title>Hello from a Dockerfile</title>` +
        `<body style="font-family:system-ui;margin:4rem auto;max-width:40rem;line-height:1.6">` +
        `<h1>Hello from a Dockerfile</h1><p><strong>Second commit, deployed by a push.</strong></p>` +
        `<p>This page is served by an image built from this repository's own Dockerfile.</p>` +
        `<p>Port ${port}. Started ${started}.</p>`,
    );
  })
  .listen(port, () => console.log(`listening on ${port}`));
