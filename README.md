# La Vela Static Website

This is a lightweight Vite project for the La Vela website.

## Editing

The code is split so normal edits do not require digging through generated markup:

- `src/content.js` contains the restaurant details, menu cards, gallery images, hours, and reviews.
- `src/main.js` contains the page sections: header, hero, about, menu, gallery, reservation, location, reviews, contact, and footer.
- The language button cycles through `EN`, `NL`, and `ES`; translations live near the top of `src/main.js`.
- `assets/site-overrides.css` contains the small custom behavior styles for the sticky header and mobile menu.
- `assets/styles.css` is the generated design stylesheet kept so the page continues to match the original design.

## Hosting

Run `npm run build`, then upload the `dist` folder to any static host, such as Netlify, Vercel, Cloudflare Pages, GitHub Pages, or regular shared hosting.

The entry file is `index.html`.

## Local Preview

Install dependencies once:

```powershell
npm.cmd install
```

Run the editable dev project:

```powershell
npm.cmd run dev
```

Then open `http://localhost:4173`.
