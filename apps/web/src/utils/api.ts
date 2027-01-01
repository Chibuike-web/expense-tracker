export function apiUrl(path: `/api/${string}`): string {
	const baseUrl = import.meta.env.VITE_API_URL;
	if (!baseUrl) throw new Error("VITE_API_URL is not configured");
	return new URL(path, baseUrl).href;
}
