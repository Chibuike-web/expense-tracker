import { sveltekit } from "@sveltejs/kit/vite";
import adapter from "@sveltejs/adapter-auto";
import { defineConfig } from "vite";
export default defineConfig({
	plugins: [sveltekit({ adapter: adapter() })],
	server: {
		port: 3000,
		proxy: { "/api": { target: "http://localhost:7000", changeOrigin: true } },
	},
});
