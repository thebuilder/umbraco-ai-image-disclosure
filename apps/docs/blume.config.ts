import { docsTheme, packageSoftware } from "@thebuilder/umbraco-docs";
import { pageflock } from "@thebuilder/umbraco-docs/analytics";
import { docsHeader } from "@thebuilder/umbraco-docs/header";
import { defineConfig } from "blume";
import { vercel } from "blume/analytics";
import { aiImageDisclosurePackage } from "./umbraco-package";

export default defineConfig({
  title: aiImageDisclosurePackage.name,
  description:
    "Check Umbraco images for C2PA evidence of AI use. Add an optional OpenAI watermark check. Missing evidence stays unknown.",
  logo: {
    image: "/logo-mark.svg",
    text: "AI Image Disclosure",
  },
  github: {
    owner: "thebuilder",
    repo: "umbraco-ai-image-disclosure",
    dir: "apps/docs",
  },
  content: {
    root: "content",
  },
  navigation: {
    tabs: [{ label: "Docs", path: "/", href: "/overview" }],
  },
  deployment: {
    site: "https://ai-image-disclosure.thebuilder.dk",
  },
  seo: {
    og: { enabled: false },
    // Paints the empty page dark in dark mode while the styles load, instead of white.
    metatags: { "color-scheme": "light dark" },
    // Tells search engines and AI agents what the package is, what it needs and where to get it.
    software: packageSoftware(aiImageDisclosurePackage),
  },
  analytics: [vercel(), pageflock("ai-image-disclosure-thebuilder-dk")],
  integrations: [docsHeader()],
  // The docs family's shared accent and fonts, so every package site looks alike.
  theme: { ...docsTheme },
  agents: {
    llmsTxt: true,
  },
});
