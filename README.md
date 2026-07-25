# La Vela Website

This is a lightweight Vite project for editing the La Vela website. The hosted build includes a small PHP + SQL backend for the full menu and admin login.

## Editing

The code is split so normal edits do not require digging through generated markup:

- `src/content.js` contains the restaurant details, menu cards, gallery images, hours, and reviews.
- `src/main.js` contains the page sections: header, hero, about, menu, gallery, reservation, location, reviews, contact, and footer.
- The language button cycles through `EN`, `NL`, and `ES`; translations live near the top of `src/main.js`.
- `assets/site-overrides.css` contains the small custom behavior styles for the sticky header and mobile menu.
- `assets/styles.css` is the generated design stylesheet kept so the page continues to match the original design.
- `public/api/` contains the PHP menu API and database config.
- `public/admin/` contains the protected admin menu editor.

## Hosting

Run:

```powershell
npm.cmd run build
```

Then upload the contents of the `dist` folder to STRATO or any host with PHP support.

The entry file is `index.html`.

## Admin Login

After uploading the build, open:

```text
/admin/
```

Default login:

```text
Username: admin
Password: change-me-now
```

Before going live, edit these values in `public/api/config.php`, then run `npm.cmd run build` again and upload the fresh `dist` folder.

## Database

By default the project uses SQLite, so PHP creates the database automatically at `data/la-vela-menu.sqlite` on the server. The `data/.htaccess` file blocks direct browser access to that database file.

If your STRATO package needs MySQL/MariaDB instead, set `DB_DRIVER` to `mysql` in `public/api/config.php` and fill in the MySQL connection values there.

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

The PHP admin and SQL API need a PHP-enabled server. The Vite dev server keeps using the fallback menu locally when PHP is not running.
