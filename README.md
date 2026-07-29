# La Vela Website

This is a lightweight Vite project for editing the La Vela website. The hosted build includes a small PHP + SQL backend for the full menu and admin login.

## Editing

The code is split so normal edits do not require digging through generated markup:

- `src/content.js` contains the restaurant details, menu cards, gallery images, and hours.
- `src/main.js` contains the page sections: header, hero, about, menu, gallery, reservation, location, reviews, contact, and footer.
- The language button cycles through `EN`, `NL`, `ES`, and `FR`; translations live near the top of `src/main.js`.
- Menu categories follow the selected site language. Menu item names and descriptions use one shared English value from the admin/database so newly added items stay consistent in every language.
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

The admin password has no plaintext default. Copy `public/api/config.local.php.example` to `public/api/config.local.php` and create a password hash:

```powershell
php -r "echo password_hash('YOUR_STRONG_PASSWORD', PASSWORD_DEFAULT), PHP_EOL;"
```

Paste the generated value into `admin_password_hash`. The username defaults to `admin` and can be changed in the same local file. Then run `npm.cmd run build` again. The ignored local config is copied into the protected PHP build without committing the hash to Git.

On a hosted server you can instead set `LA_VELA_ADMIN_USERNAME` and `LA_VELA_ADMIN_PASSWORD_HASH` environment variables.

## Database

By default the project uses SQLite, so PHP creates the database automatically at `data/la-vela-menu.sqlite` on the server. The `data/.htaccess` file blocks direct browser access to that database file.

If your STRATO package needs MySQL/MariaDB instead, set `DB_DRIVER` to `mysql` in `public/api/config.php` and fill in the MySQL connection values there.

## Google Reviews

The reviews section uses Places API (New) from PHP, so the API key is never sent to the browser.

1. Enable **Places API (New)** in Google Cloud and create an API key restricted to that API and your server IP.
2. Copy `public/api/config.local.php.example` to `public/api/config.local.php`.
3. Put the key in `google_places_api_key`. You may leave `google_places_place_id` empty; the endpoint then finds the exact restaurant at Avinguda de la Platja 28 using Text Search (New).
4. Run `npm.cmd run build` so the private local config is copied into the PHP-enabled `dist` build.

`public/api/config.local.php` is ignored by Git. On a hosted server you can alternatively set `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACES_PLACE_ID` as environment variables.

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
