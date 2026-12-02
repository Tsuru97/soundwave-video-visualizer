import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "soundwave-video-visualizer",
    compatibilityDate: "2026-12-02",
    workersDev: true,
    previewUrls: true,
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "single-page-application",
    },
    observability: {
      enabled: true,
      logs: {
        enabled: true,
        invocationLogs: true,
        persist: true,
      },
      traces: {
        enabled: true,
        persist: true,
      },
    },
  },
});
