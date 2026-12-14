import express from "express";
import path from "node:path";
import { app as api, ready } from "./app.js";

await ready;

const app = express();
app.use(api);

const dist = path.resolve("dist");
// Hashed build files never change, so browsers can keep them; images are cached for 30 days; index.html is always fresh.
app.use(express.static(dist, {
  setHeaders(res, file) {
    if (file.includes(`${path.sep}assets${path.sep}`)) res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    else if (/\.(webp|avif|png|jpe?g|gif|svg|ico|mp4|webm)$/i.test(file)) res.setHeader("Cache-Control", "public, max-age=2592000");
    else if (file.endsWith(".html")) res.setHeader("Cache-Control", "no-cache");
  },
}));
app.get(/^(?!\/api).*/, (_req, res) => {
  res.sendFile(path.join(dist, "index.html"));
});

const port = Number(process.env.PORT) || 3000;
app.listen(port, () => {
  console.log(`Navalam site listening on http://localhost:${port}`);
});
