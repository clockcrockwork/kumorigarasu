import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const photos = Object.entries({
  "assets/autumn_road_tonemapped.jpg": "4d23f790ede356c9c91ad9a0c96ec51299d65b34c7f0fa4ea0ee0a0d7e433aba",
  "assets/cc0-night-bridge.jpg": "39dd8ae61111dd255a8f389fea1706b1f3147298edbfa667ca9be2f2cb2f7573",
  "assets/cc0-signal-hill-sunrise.jpg": "92eb0768ea82f2858181c644425aef36608de7026aa094103428062e40e8062d",
  "assets/cc0-vignaioli-night.jpg": "2a4491a66ac6ba694e44698541e126cf6dc43d4eebbdfd23ed4fd6f70acb1e9e",
  "assets/cc0-urban-street-02.jpg": "b2a699df5e1f2653463c421ca1101331f3e32146610ccf70a5bf5e2a1f2db32e"
});
const html = readFileSync(new URL("index.html", root), "utf8");
for (const [path, checksum] of photos) {
  const image = readFileSync(new URL(path, root));
  assert.equal(createHash("sha256").update(image).digest("hex"), checksum, path);
  assert.ok(html.includes(path), `Unused or missing HTML reference: ${path}`);
}
console.log(`Verified ${photos.length} bundled photos and their HTML references.`);
