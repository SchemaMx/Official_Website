// The live demo: the real Omega app with a fictional clinic, running entirely in
// the visitor's browser — no server behind it. Its files are in
// public/omega/demo/app/, built from the omega repo (loom: npm run build:web).
export const DEMO_APP_URL = '/omega/demo/app/index.html'

export const demoPath = (lang: string) => `/omega/demo/live?lang=${lang}`
