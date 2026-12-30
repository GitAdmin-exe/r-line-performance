# R Line Performance website

A responsive static catalogue website built with HTML, CSS and vanilla JavaScript.

## Files
- `index.html` — page structure and catalogue content
- `styles.css` — responsive styling
- `script.js` — mobile navigation, category filters, search and WhatsApp enquiries

## Before publishing
1. Open `script.js`.
2. Replace `2547XXXXXXXX` with the business WhatsApp number, using international format with digits only. Example format: `2547XXXXXXXX`.
3. Update the sample product names, categories and images in `index.html` and `styles.css`.
4. Add real prices only after confirming product availability, specifications and delivered costs. The initial catalogue uses “Request price” to avoid displaying unverified prices.

## Preview locally
Open `index.html` in a browser. For a local development server, use the VS Code Live Server extension.

## Publish with GitHub and Vercel
1. Create a GitHub repository, for example `r-line-performance`.
2. Upload `index.html`, `styles.css`, `script.js` and this README to the repository root.
3. In Vercel, choose **Add New → Project**, import the GitHub repository and deploy.
4. Framework preset: **Other**. Build command: leave blank. Output directory: `.`.
5. Vercel will provide a deployment URL. Add a custom domain later through Project Settings → Domains.

This is a static front-end starter. It does not yet include payment processing, inventory management, customer accounts or a backend.
