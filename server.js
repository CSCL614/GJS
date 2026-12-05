const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');
const os = require('os');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf'
};

const server = http.createServer((req, res) => {
  // Security Headers for all responses
  const securityHeaders = {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline' https://unpkg.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https:; connect-src 'self' https://api.web3forms.com; frame-src https://maps.google.com https://www.google.com https://api.web3forms.com;"
  };

  // Only allow safe read-only methods (GET, HEAD)
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, Object.assign({ 'Content-Type': 'text/plain; charset=utf-8', 'Allow': 'GET, HEAD' }, securityHeaders));
    res.end('405 Method Not Allowed');
    return;
  }

  // Pre-check raw URL for directory traversal or encoded tricks before normalization
  const rawUrl = req.url || '';
  let decodedForCheck = rawUrl;
  try {
    for (let i = 0; i < 3; i++) {
      const next = decodeURIComponent(decodedForCheck);
      if (next === decodedForCheck) break;
      decodedForCheck = next;
    }
  } catch (err) {
    res.writeHead(400, Object.assign({ 'Content-Type': 'text/plain; charset=utf-8' }, securityHeaders));
    res.end('400 Bad Request');
    return;
  }

  if (
    rawUrl.includes('..') ||
    decodedForCheck.includes('..') ||
    decodedForCheck.includes('\0') ||
    rawUrl.toLowerCase().includes('%2e%2e') ||
    rawUrl.toLowerCase().includes('%252e%252e')
  ) {
    res.writeHead(403, Object.assign({ 'Content-Type': 'text/plain; charset=utf-8' }, securityHeaders));
    res.end('403 Forbidden');
    return;
  }

  let pathname = '/index.html';
  try {
    const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    pathname = decodeURIComponent(parsedUrl.pathname);
  } catch (urlErr) {
    res.writeHead(400, Object.assign({ 'Content-Type': 'text/plain; charset=utf-8' }, securityHeaders));
    res.end('400 Bad Request');
    return;
  }

  // Normalize path
  if (pathname === '/') {
    pathname = '/index.html';
  } else if (!path.extname(pathname)) {
    // Check clean URLs
    const directHtml = pathname + '.html';
    if (fs.existsSync(path.join(PUBLIC_DIR, directHtml))) {
      pathname = directHtml;
    }
  }

  // Prevent directory traversal using strict path.resolve
  const safePublicDir = path.resolve(PUBLIC_DIR);
  const resolvedPath = path.resolve(safePublicDir, '.' + pathname);

  if (!resolvedPath.startsWith(safePublicDir + path.sep) && resolvedPath !== safePublicDir) {
    res.writeHead(403, Object.assign({ 'Content-Type': 'text/plain; charset=utf-8' }, securityHeaders));
    res.end('403 Forbidden');
    return;
  }

  // Block hidden dotfiles and segments (.git, .env, etc.)
  const relativePath = path.relative(safePublicDir, resolvedPath);
  const segments = relativePath.split(path.sep);
  if (segments.some(seg => seg.startsWith('.'))) {
    res.writeHead(403, Object.assign({ 'Content-Type': 'text/plain; charset=utf-8' }, securityHeaders));
    res.end('403 Forbidden');
    return;
  }

  // Block server code, internal configs, test suites, and internal directories from public HTTP access
  const blockedDirs = ['node_modules', 'scratch', '__macosx', '.git', 'document'];
  const blockedExactFiles = [
    'server.js',
    'package.json',
    'package-lock.json',
    'image-manifest.md',
    'readme.md'
  ];

  const firstSeg = segments[0].toLowerCase();
  const baseName = path.basename(resolvedPath).toLowerCase();
  const lowerRel = relativePath.toLowerCase().replace(/\\/g, '/');

  if (
    blockedDirs.includes(firstSeg) ||
    blockedExactFiles.includes(baseName) ||
    lowerRel.startsWith('test-') ||
    lowerRel.startsWith('audit-') ||
    lowerRel.startsWith('optimize-') ||
    lowerRel.startsWith('update-') ||
    lowerRel.startsWith('download-')
  ) {
    res.writeHead(403, Object.assign({ 'Content-Type': 'text/plain; charset=utf-8' }, securityHeaders));
    res.end('403 Forbidden');
    return;
  }

  fs.stat(resolvedPath, (err, stats) => {
    if (err || !stats.isFile()) {
      // Serve 404.html
      const notFoundPath = path.join(safePublicDir, '404.html');
      if (fs.existsSync(notFoundPath)) {
        res.writeHead(404, Object.assign({ 'Content-Type': 'text/html; charset=utf-8' }, securityHeaders));
        if (req.method === 'HEAD') {
          res.end();
        } else {
          fs.createReadStream(notFoundPath).pipe(res);
        }
      } else {
        res.writeHead(404, Object.assign({ 'Content-Type': 'text/plain; charset=utf-8' }, securityHeaders));
        res.end('404 Not Found');
      }
      return;
    }

    const ext = path.extname(resolvedPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    // Cache policy: disable caching during active development so all updates take effect immediately
    const cacheControl = (ext === '.html' || ext === '.js' || ext === '.css')
      ? 'no-cache, no-store, must-revalidate, max-age=0'
      : 'public, max-age=86400';

    res.writeHead(200, Object.assign({
      'Content-Type': contentType,
      'Cache-Control': cacheControl
    }, securityHeaders));

    if (req.method === 'HEAD') {
      res.end();
    } else {
      fs.createReadStream(resolvedPath).pipe(res);
    }
  });
});

server.listen(PORT, '0.0.0.0', () => {
  const nets = os.networkInterfaces();
  const ips = [];
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        ips.push(net.address);
      }
    }
  }
  console.log(`====================================================`);
  console.log(`  GJS Multi Specialty Hospital Website Server`);
  console.log(`  Local URL:   http://localhost:${PORT}`);
  ips.forEach(ip => {
    console.log(`  Network URL: http://${ip}:${PORT}`);
  });
  console.log(`  Routes available:`);
  console.log(`    - Home:         http://localhost:${PORT}/`);
  console.log(`    - About:        http://localhost:${PORT}/about`);
  console.log(`    - Facilities:   http://localhost:${PORT}/facilities`);
  console.log(`    - Specialities: http://localhost:${PORT}/specialities`);
  console.log(`    - Gallery:      http://localhost:${PORT}/gallery`);
  console.log(`    - Help:         http://localhost:${PORT}/help`);
  console.log(`    - Contact:      http://localhost:${PORT}/contact`);
  console.log(`====================================================`);
});
