// @ts-check
import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import { satteri } from "@astrojs/markdown-satteri";
import starlight from "@astrojs/starlight";
import starlightLinksValidator from "starlight-links-validator";
import astroD2 from "astro-d2";
import tailwindcss from "@tailwindcss/vite";
import Icons from "unplugin-icons/vite";
import RPMSpec from "./components/spec.json";
import rhai from "./components/rhai.json";

const site =
  process.env.USE_LOCALHOST === "true" ? "http://localhost:4321" : "https://docs.terrapkg.com";

// https://astro.build/config
export default defineConfig({
  site: site,

  trailingSlash: "never",

  integrations: [
    astroD2({
      experimental: {
        useD2js: true,
      },
    }),
    starlight({
      title: "Terra Documentation",
      defaultLocale: "en",
      locales: {
        root: {
          label: "English",
          lang: "en",
        },
      },
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/terrapkg",
        },
        {
          icon: "discord",
          label: "Fyra Labs Discord",
          href: "https://fyralabs.com/discord",
        },
        {
          icon: "blueSky",
          label: "Bluesky",
          href: "https://bsky.app/profile/terrapkg.bsky.social",
        },
        {
          // It's Misskey but Starlight doesn't currently have an icon for this.
          icon: "mastodon",
          label: "Misskey",
          href: "https://fedi.fyralabs.com/@terra",
        },
        {
          icon: "twitter",
          label: "Twitter",
          href: "https://twitter.com/terra_repo",
        },
      ],
      head: [
        {
          tag: "script",
          attrs: {
            src: "https://plausible.fyralabs.com/js/script.outbound-links.js",
            defer: true,
            "data-domain": "docs.terrapkg.com",
          },
        },
      ],
      sidebar: [
        {
          label: "Welcome",
          items: [{ label: "Introduction", slug: "index" }],
        },
        {
          label: "General",
          items: [
            { label: "General", slug: "general/infrastructure" },
            { label: "FAQ", slug: "general/faq" },
          ],
        },
        {
          label: "Using Terra",
          items: [{ autogenerate: { directory: "usage" } }],
        },
        {
          label: "Contributing",
          items: [
            { label: "Getting Started", slug: "contributing/getting-started" },
            { label: "Policies", slug: "contributing/policies" },
            {
              label: "Guidelines",
              items: [
                { label: "General Guidelines", slug: "contributing/guidelines" },
                {
                  label: "Language Guidelines",
                  items: [
                    { label: "Assembly", slug: "contributing/langs/assembly" },
                    { label: "Go", slug: "contributing/langs/go" },
                    { label: "Haskell", slug: "contributing/langs/haskell" },
                    { label: "Java", slug: "contributing/langs/java" },
                    {
                      label: "JavaScript, TypesScript, and Webapps",
                      slug: "contributing/langs/js-ts",
                    },
                    { label: "Nim", slug: "contributing/langs/nim" },
                    { label: "OCaml", slug: "contributing/langs/ocaml" },
                    { label: "Rust", slug: "contributing/langs/rust" },
                    { label: "Zig", slug: "contributing/langs/zig" },
                  ],
                },
                {
                  label: "Terra RPM Macros",
                  items: [
                    { label: "General Purpose", slug: "contributing/macros/terra" },
                    { label: "Assembly", slug: "contributing/macros/asm" },
                    { label: "Go", slug: "contributing/macros/go" },
                    { label: "Haskell (Cabal)", slug: "contributing/macros/haskell" },
                    { label: "HolyC", slug: "contributing/macros/holyc" },
                    {
                      label: "JavaScript, TypesScript, and Webapps",
                      slug: "contributing/macros/js-ts",
                    },
                    { label: "Nim", slug: "contributing/macros/nim" },
                    { label: "Rust", slug: "contributing/macros/rust" },
                    { label: "Zig", slug: "contributing/macros/zig" },
                  ],
                },
                {
                  label: "Special Guidelines",
                  items: ["contributing/appstream"],
                },
              ],
            },
            { label: "Autoupdating Packages", slug: "contributing/autoupdate" },
          ],
        },
        {
          label: "Tuatara",
          items: [
            { label: "Rust", slug: "tuatara/rust" },
            { label: "Go", slug: "tuatara/go" },
            { label: "Installing", slug: "tuatara/installing" },
            { label: "Contributing & Packaging", slug: "tuatara/packaging" },
          ],
        },
      ],
      lastUpdated: true,
      editLink: {
        baseUrl: "https://github.com/terrapkg/docs",
      },
      expressiveCode: {
        themes: ["github-dark"],
        shiki: {
          langs: [
            // @ts-expect-error TypeScript wants you use JSON.parse(), despite this working perfectly fine.
            { ...RPMSpec, aliases: ["rpmspec"] },
            // @ts-expect-error TypeScript wants you use JSON.parse(), despite this working perfectly fine.
            { ...rhai, aliases: ["rhai"] },
          ],
          // By default Shiki uses Oniguruma with WASM in Expressive Code, Cloudflare does not support this.
          engine: "javascript",
        },
      },
      plugins:
        process.env.CHECK_LINKS === "true"
          ? [starlightLinksValidator({ errorOnFallbackPages: false })]
          : [],
    }),
    react(),
  ],

  vite: {
    plugins: [
      Icons({
        compiler: "astro",
      }),
      tailwindcss(),
    ],
  },

  adapter: cloudflare({
    imageService: "compile",
    prerenderEnvironment: "node",
  }),

  markdown: {
    processor: satteri({
      // Force footnotes to render as text for better accessibility.
      features: {
        gfm: {
          footnotes: {
            backContent: (n, _k) => `↩️ Back to reference ${n}`,
          },
        },
      },
    }),
  },
});
