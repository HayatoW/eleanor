import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Storybook consumes the committed route tree. Do not run file-route generation
// or route code-splitting here; those belong to the application's Vite pipeline.
export default defineConfig({ plugins: [react()] });
