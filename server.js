const http = require("http");
const fs = require("fs");
const path = require("path");

const port = 3000;

const server = http.createServer((req, res) => {
  const routes = {
    "/": "/index.html",
    "/about": "/about.html",
    "/contact-me": "/contact-me.html",
  };

  const fileName = routes[req.url] || req.url;

  const filePath = path.join(__dirname, fileName);

  const extName = path.extname(filePath).toLocaleLowerCase();

  let mimeTypes = {
    ".html": "text/html",
    ".css": "text/css",
    ".js": "text/javascript",
    ".png": "text/png",
  };

  const contentType = mimeTypes[extName] || "application/octet-stream";

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code == "ENOENT") {
        const errorPagePath = path.join(__dirname, "404.html");

        fs.readFile(errorPagePath, (err, content) => {
          res.writeHead(404, { "Content-Type": "text/html" });
          res.end(content);
        });
      } else {
        res.writeHead(500);
        res.end(`Server Error: ${err.code}`);
      }
    } else {
      res.writeHead(200, { "Content-Type": contentType });
      res.end(content);
    }
  });
});

server.listen(port, () => {
  console.log(`Server is Listening to Port ${port}`);
});
