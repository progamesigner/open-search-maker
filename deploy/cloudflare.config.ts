import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "open-search-maker",
    compatibilityDate: "2026-10-16",
    workersDev: false,
    previewUrls: true,
    domains: [{ hostname: "open-search-maker.0x148.com", production: true, previews: false }],
    assets: { notFoundHandling: "404-page" },
  },
});
