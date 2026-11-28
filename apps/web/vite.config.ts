import stylex from "@stylexjs/unplugin";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig } from "vite";

function stylexDevStylesheet() {
	return {
		name: "stylex-dev-stylesheet",
		transformIndexHtml(html: string, context: { server?: unknown }) {
			if (!context.server) return html;
			return html.replace(
				"</head>",
				'\t\t<link rel="stylesheet" href="/virtual:stylex.css" />\n\t</head>',
			);
		},
	};
}

export default defineConfig({
	plugins: [
		tanstackRouter({ target: "react", autoCodeSplitting: true }),
		stylex.vite({ devMode: "css-only", useCSSLayers: true }),
		stylexDevStylesheet(),
		react({ babel: { plugins: ["babel-plugin-react-compiler"] } }),
	],
	server: {
		proxy: {
			"/api": {
				target: "http://localhost:7000",
				changeOrigin: true,
			},
		},
	},
});
