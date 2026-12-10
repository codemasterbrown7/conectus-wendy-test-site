import { defineConfig } from "vite";

// Published on GitHub Pages under the repository name. Pages serves the repository files as they are;
// the build lists every page so a preview build includes /strategy-day.
export default defineConfig({
  base: "/conectus-wendy-test-site/",
  build: { rollupOptions: { input: { main: "index.html", strategyDay: "strategy-day/index.html" } } },
});
