import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The site is served from https://auyongxian.github.io/C390_Portfolio_Development/
// If you rename the GitHub repository, change `base` to "/<new-repo-name>/".
export default defineConfig({
  base: process.env.RENDER ? "/" : "/C390_Portfolio_Development/",
  plugins: [react({ include: /\.(js|jsx)$/ })],
  // Let .js files contain JSX (React components are written as .js files in this project).
  esbuild: { loader: "jsx", include: /src\/.*\.js$/, exclude: [] },
  optimizeDeps: { esbuildOptions: { loader: { ".js": "jsx" } } }
});
