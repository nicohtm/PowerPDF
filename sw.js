// Hält PowerPDF offline bereit. Es landen nur die Programmdateien im Speicher, niemals deine PDFs.
const NAME = "powerpdf-0cb59e62265a", FILES = ["app.css","app.js","cmaps.bin","de.ftl","fonts/FoxitDingbats.pfb","fonts/FoxitFixed.pfb","fonts/FoxitFixedBold.pfb","fonts/FoxitFixedBoldItalic.pfb","fonts/FoxitFixedItalic.pfb","fonts/FoxitSerif.pfb","fonts/FoxitSerifBold.pfb","fonts/FoxitSerifBoldItalic.pfb","fonts/FoxitSerifItalic.pfb","fonts/FoxitSymbol.pfb","fonts/LiberationSans-Bold.ttf","fonts/LiberationSans-BoldItalic.ttf","fonts/LiberationSans-Italic.ttf","fonts/LiberationSans-Regular.ttf","iccs/CGATS001Compat-v2-micro.icc","icon-192.png","icon-512.png","icon-maskable.png","index.html","locale.json","manifest.webmanifest","pdf.worker.js","wasm/jbig2.wasm","wasm/jbig2_nowasm_fallback.js","wasm/openjpeg.wasm","wasm/openjpeg_nowasm_fallback.js","wasm/qcms_bg.wasm"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" }))))));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith("powerpdf-") && n !== NAME).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  const key = e.request.mode === "navigate" ? "index.html" : u.origin + u.pathname;
  e.respondWith(caches.open(NAME).then((c) => c.match(key)).then((r) => r || fetch(e.request)));
});
