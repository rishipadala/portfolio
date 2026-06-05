import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
  ...nextVitals,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    rules: {
      // App Router loads fonts in src/app/layout.js which is correct.
      // This rule is a legacy pages/ check and fires as a false-positive here.
      "@next/next/no-page-custom-font": "off",
    },
  },
]);

export default eslintConfig;
