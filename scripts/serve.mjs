import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";

const root = resolve("out");
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || "127.0.0.1";
const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".woff2": "font/woff2",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".map": "application/json",
};

createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  } catch {
    response.writeHead(400).end();
    return;
  }

  if (base && pathname === base) {
    response.writeHead(308, { Location: base + "/" }).end();
    return;
  }
  const inBase = pathname.startsWith(base + "/");
  const relative = inBase ? pathname.slice(base.length) : "";
  let file = resolve(root, "." + relative);
  let status = 200;
  try {
    if (!inBase || (file !== root && !file.startsWith(root + sep))) throw new Error("Missing file");
    if ((await stat(file)).isDirectory()) {
      if (!pathname.endsWith("/")) {
        response.writeHead(308, { Location: encodeURI(pathname) + "/" }).end();
        return;
      }
      file = resolve(file, "index.html");
      await stat(file);
    }
  } catch {
    file = resolve(root, "404.html");
    status = 404;
  }

  const stream = createReadStream(file);
  stream.on("error", () => {
    if (!response.headersSent) response.writeHead(404).end();
    else response.destroy();
  });
  stream.on("open", () => {
    response.writeHead(status, {
      "Content-Type": contentTypes[extname(file)] || "text/plain; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
    });
    if (request.method === "HEAD") {
      stream.destroy();
      response.end();
    } else {
      stream.pipe(response);
    }
  });
}).listen(port, host, () => process.stdout.write(`Vorschau unter http://${host}:${port}${base}/\n`));
