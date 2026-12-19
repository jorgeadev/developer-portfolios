import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
	plugins: [react()],
	server: { port: 3002 },
	preview: { port: 3002 },
	// Keep CRA's output folder so existing deploy settings (Netlify) still work.
	build: { outDir: "build" },
});
