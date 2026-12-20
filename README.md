# Vithya Sri R – Portfolio (React + Vite)

## Run locally
    npm install
    npm run dev        # http://localhost:5173

## Production build
    npm run build      # outputs to dist/
    npm run preview    # serve the build locally

## Customise
- Content (experience, projects, skills, links, photo): `src/data.js`
- Colours and layout: `src/styles.css` (CSS variables at the top)
- Pages: `src/pages/`, shared pieces: `src/components/`

Deploy `dist/` to Netlify, Vercel, GitHub Pages or any static host (HashRouter needs no server rewrites).

## Troubleshooting
- Use Node.js 18 or newer (`node -v`).
- Keep the terminal running `npm run dev` open; closing it stops the server.
- If `localhost` does not load, try http://127.0.0.1:5173 or the Network URL Vite prints.
- If the port is busy, run `npm run dev -- --port 3000`.
