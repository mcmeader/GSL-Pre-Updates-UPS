// mock data API for Angular v21 development
const jsonServer = require('json-server');
const path = require('path');
const chokidar = require('chokidar');

const server = jsonServer.create();
const PORT = 3000;

// Middleware: logger, CORS, static files
server.use(jsonServer.defaults());

// Body parser
server.use(jsonServer.bodyParser);

// API router (prefix with /api for Angular dev)
let router = jsonServer.router(path.join(__dirname, 'api/db.json'));
server.use('/api', router);

// Watch db.json for changes
const dbPath = path.join(__dirname, 'api/db.json');
chokidar.watch(dbPath).on('change', () => {
  console.log('[mock-server] Detected db.json change, reloading router...');
  server._router.stack = server._router.stack.filter((layer) => !layer.regexp?.test('/api'));
  router = jsonServer.router(dbPath);
  server.use('/api', router);
});

// Start server
server.listen(PORT, () => {
  console.log(`[mock-server] API running at http://localhost:${PORT}/`);
});
