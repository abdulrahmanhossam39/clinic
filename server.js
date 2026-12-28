const express = require('express');
const next = require('next');

const app = next({ dev: !process.argv.includes('--prod') });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = express();

  // Express receives every request and lets Next.js render the page
  server.use((req, res) => handle(req, res));

  server.listen(3000, () => console.log('http://localhost:3000'));
});
