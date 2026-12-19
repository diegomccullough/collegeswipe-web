import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"
import nextTypeScript from "eslint-config-next/typescript"

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  globalIgnores([
    ".next/**",
    "node_modules/**",
    "components/ui/**",
    "components/animated-text.tsx",
    "components/cta-section.tsx",
    "components/faq-section.tsx",
    "components/features-section.tsx",
    "components/hero-section.tsx",
    "components/ios-cta-section.tsx",
    "components/services-section.tsx",
    "components/stats-section.tsx",
    "components/testimonials-section.tsx",
  ]),
])
