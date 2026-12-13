import type { CloudflareConfig } from "cf/config";

export default {
  worker: {
    name: "nacho-althabe",
    compatibilityDate: "2026-12-13",
    domains: ["althabe.com", "www.althabe.com"],
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
  },
} satisfies CloudflareConfig;
