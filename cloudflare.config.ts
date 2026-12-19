import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "terra-docs",
    compatibilityDate: "2026-04-24",
    compatibilityFlags: ["global_fetch_strictly_public", "nodejs_compat"],
    entrypoint: "@astrojs/cloudflare/entrypoints/server",
    observability: {
      enabled: true,
    },
    env: {
      ASSETS: bindings.assets(),
    },
  },
});
