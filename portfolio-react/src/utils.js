// Builds a URL for a file in /public that works with any Vite base path
export const asset = (path) => import.meta.env.BASE_URL + path;
