import { createServer } from 'http';
import { readFile, readdir } from 'fs/promises';
import { stat } from 'fs';
import { join, extname } from 'path';

const PORT = process.env.PORT || 3000;
const STATIC_PATH = join(process.cwd(), '../dist');

// A mapping of file extensions to MIME types
const MIME_TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.wav': 'audio/wav',
  '.mp4': 'video/mp4',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp'
};

const server = createServer(async (req, res) => {
  let relativePath = req.url.split('?')[0]; // Remove query string for file lookup
  let fullPath = join(STATIC_PATH, relativePath);

  // Check if path is a file or directory using fs.stat
  stat(fullPath, async (err, stats) => {
    if (err) {
      // Handle file or directory not found
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end('<h1>404 Not Found</h1>');
      return;
    }

    if (stats.isDirectory()) {
      // Path is a directory, show contents
      try {
        const files = await readdir(fullPath);
        const listItems = files.map(file => {
          const fileUrl = join(relativePath, file);
          return `<li><a href="${fileUrl}">${file}</a></li>`;
        }).join('');

        const html = `
          <!DOCTYPE html>
          <html lang="en">
          <head>
              <meta charset="UTF-8">
              <title>Directory Listing of ${relativePath}</title>
              <style>
                  body { font-family: sans-serif; }
              </style>
          </head>
          <body>
              <ul>
                  ${listItems}
              </ul>
          </body>
          </html>
        `;
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(html);
      } catch (error) {
        res.writeHead(500, { 'Content-Type': 'text/html' });
        res.end('<h1>500 Internal Server Error</h1>');
      }
    } else {
      // Path is a file, serve it as before
      try {
        const fileContent = await readFile(fullPath);
        const fileExtension = extname(fullPath);
        const mimeType = MIME_TYPES[fileExtension] || 'application/octet-stream';
        res.writeHead(200, { 'Content-Type': mimeType });
        res.end(fileContent);
      } catch (error) {
        res.writeHead(500, { 'Content-Type': 'text/html' });
        res.end('<h1>500 Internal Server Error</h1>');
      }
    }
  });
});

server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});

