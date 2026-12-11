import { build } from "esbuild";
import { createRequire } from "node:module";
import { renderToString } from "react-dom/server";
import React from "react";
import { unlink } from "node:fs/promises";
const file = new URL("./app-check.cjs", import.meta.url);
await build({
  entryPoints: ["src/App.jsx"],
  bundle: true,
  define: { "import.meta.env.BASE_URL": JSON.stringify("./") },
  platform: "node",
  format: "cjs",
  external: ["react"],
  outfile: file.pathname.replace(/^\/(\w:)/, "$1"),
  jsx: "transform",
});
try {
  const require = createRequire(import.meta.url);
  const App = require(file.pathname.replace(/^\/(\w:)/, "$1")).default;
  const html = renderToString(React.createElement(App));
  if (!html.includes("لبخندی") || !html.includes("doctor.webp"))
    throw Error("Missing page content");
  console.log(
    "PASS: App renders without ReferenceError; hero and image markup present.",
  );
} finally {
  await unlink(file);
}
