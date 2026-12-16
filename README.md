# Paluku
Spoken Telugu lessons in Roman Hindi. Start at index.html. Run `node build-site.cjs` to produce the Vercel static output in dist. No API key or external backend is required. Microphone access needs HTTPS or a browser that supports local files. The MayaVoice model loads on demand. See MayaVoice/README.txt for credits and noncommercial use restrictions.

Progress stays in browser storage. Export and import under Progress to switch sites or devices.

For the local single-file lesson UI run `node portable.cjs` and keep MayaVoice beside Paluku.html. For browser checks install playwright-core locally and use Edge. See TEST_REPORT.md for scope and limitations.
