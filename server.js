const http = require('http');
const fs = require('fs');
const path = require('path');

let PORT = parseInt(process.env.PORT, 10) || 3000;
const BASE_DIR = fs.existsSync(path.join(__dirname, 'www.kelvaris.com'))
  ? path.join(__dirname, 'www.kelvaris.com')
  : path.join(__dirname, 'www.visionspark.co.in');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject',
  '.txt': 'text/plain; charset=utf-8'
};

function tryFindFile(reqPath) {
  let decodedPath = decodeURIComponent(reqPath.split('?')[0]);
  if (decodedPath === '/') decodedPath = '/index.html';

  // 1. Direct match in www.kelvaris.com
  let directPath = path.join(BASE_DIR, decodedPath);
  if (fs.existsSync(directPath) && fs.statSync(directPath).isFile()) {
    return directPath;
  }

  // 2. Try with .html extension (e.g. /contact -> contact.html)
  let htmlPath = path.join(BASE_DIR, decodedPath + '.html');
  if (fs.existsSync(htmlPath) && fs.statSync(htmlPath).isFile()) {
    return htmlPath;
  }

  // 3. Check in root directory for downloaded fonts/maps/etc.
  let rootPath = path.join(__dirname, decodedPath);
  if (fs.existsSync(rootPath) && fs.statSync(rootPath).isFile()) {
    return rootPath;
  }

  // 4. SPA fallback: if it's an HTML navigation route, serve index.html
  let ext = path.extname(decodedPath);
  if (!ext || ext === '.html') {
    let indexPath = path.join(BASE_DIR, 'index.html');
    if (fs.existsSync(indexPath)) {
      return indexPath;
    }
  }

  return null;
}

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', '*');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const filePath = tryFindFile(req.url);

  if (!filePath) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 Not Found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  res.writeHead(200, {
    'Content-Type': contentType,
    'Cache-Control': 'no-cache'
  });

  const stream = fs.createReadStream(filePath);
  stream.pipe(res);
  stream.on('error', (err) => {
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('Server Error');
    }
  });
});

function startServer(portToTry) {
  server.listen(portToTry, '0.0.0.0', () => {
    console.log(`\n==================================================`);
    console.log(` Kelvaris Technologies Live Server is running!`);
    console.log(` Local URL:    http://localhost:${portToTry}`);
    console.log(` Contact page: http://localhost:${portToTry}/contact`);
    console.log(` About page:   http://localhost:${portToTry}/about`);
    console.log(` Courses page: http://localhost:${portToTry}/courses`);
    console.log(`==================================================\n`);
  });

  server.once('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`Port ${portToTry} in use, trying ${portToTry + 1}...`);
      startServer(portToTry + 1);
    } else {
      console.error('Server error:', err);
    }
  });
}

startServer(PORT);
