# Development checks

Run `node scripts/verify-assets.mjs` to verify the bundled photographs and
their references. This check uses only Node's built-ins.

For a browser smoke check, serve the repository as described in the README.
Run on a desktop viewport and a 390 CSS pixel viewport: draw a stroke, open
settings, change the photo and verify its credit, then re-fog. Check that a
double tap on a settings control does not zoom the page while normal browser
accessibility gestures remain available elsewhere. Record browser and device.
