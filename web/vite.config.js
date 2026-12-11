import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  server: {
    port: 3000,
    open: true,
  },

  build: {
    // Vite's default is `dist`. This project emits to `build` so the Vercel
    // project's existing output-directory setting keeps working unchanged.
    outDir: "build",
    sourcemap: false,
    rollupOptions: {
      output: {
        // Split heavy third-party libraries into separate cached chunks.
        // Rolldown (Vite 8) requires manualChunks to be a function.
        // - vendor: React, React-DOM, React-Router — rarely changes between
        //   deployments, so browsers re-use the cached copy.
        // - leaflet: the map library is only needed on map view, isolating it
        //   here lets the main chunk stay lean.
        manualChunks(id) {
          if (id.includes("node_modules/leaflet")) {
            return "leaflet";
          }
          if (
            id.includes("node_modules/react/") ||
            id.includes("node_modules/react-dom/") ||
            id.includes("node_modules/react-router")
          ) {
            return "vendor";
          }
        },
      },
    },
  },
});
