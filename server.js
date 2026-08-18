// server.js — minimal static server for local preview (node server.js)
const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "public");
const PORT = process.env.PORT || 4321;
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".json": "application/json",
  ".xml": "application/xml",
  ".txt": "text/plain",
  ".mp4": "video/mp4",
};

function send(res, status, type, data) {
  res.writeHead(status, { "Content-Type": type });
  res.end(data);
}

const server = http.createServer((req, res) => {
  let urlPath = decodeURIComponent(req.url.split("?")[0]);
  if (urlPath === "/") urlPath = "/index.html";

  let filePath = path.join(ROOT, urlPath);
  // prevent traversal
  if (!filePath.startsWith(ROOT)) return send(res, 403, "text/plain", "Forbidden");

  fs.stat(filePath, (err, stat) => {
    if (!err && stat.isDirectory()) {
      filePath = path.join(filePath, "index.html");
    }
    fs.readFile(filePath, (e, data) => {
      if (e) {
        // SPA-style fallback to 404 page
        const notFound = path.join(ROOT, "404", "index.html");
        fs.readFile(notFound, (e2, d2) => {
          if (e2) return send(res, 404, "text/plain", "404 Not Found");
          send(res, 404, "text/html; charset=utf-8", d2);
        });
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      send(res, 200, MIME[ext] || "application/octet-stream", data);
    });
  });
});

server.listen(PORT, () => {
  console.log(`AVD site preview: http://localhost:${PORT}`);
});
