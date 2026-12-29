# Qrescent Software Solutions Website

React + Vite starter website using the supplied Qrescent logo and black/white/gold theme.

## Run locally (Windows, VS Code terminal)

1. Install Node.js LTS if not already installed.
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL shown by Vite (usually http://localhost:5173).

## Production build

Run `npm run build`. Deploy the generated `dist` directory.

## Cloudflare Pages

Connect your GitHub repository to Cloudflare Pages. Set build command to `npm run build` and output directory to `dist`. Then add your purchased custom domain under the Pages project's Custom domains settings and follow the DNS prompts.

## Important before publishing

- The contact form is a visual prototype only. It does **not** send messages. Connect a contact form provider or backend and test it before publishing.
- Dashboard numbers are illustrative, not real HMS data. Replace the demo dashboard with your own screenshots when ready.
- Check product feature descriptions against the currently released HMS version.
- The logo is the original supplied file in `public/qrescent-logo.png`.
