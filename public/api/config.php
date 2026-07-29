<?php
declare(strict_types=1);

const APP_DEBUG = false;

// Use "sqlite" for the easiest upload. Use "mysql" if your STRATO package only offers MySQL/MariaDB.
const DB_DRIVER = 'sqlite';

// Source and dist share one persistent database during local development.
// A standalone uploaded dist build falls back to its own protected data folder.
$localProjectRoot = dirname(__DIR__, 2);
define(
    'SQLITE_PATH',
    is_dir($localProjectRoot . '/public')
        ? $localProjectRoot . '/data/la-vela-menu.sqlite'
        : __DIR__ . '/../data/la-vela-menu.sqlite'
);

const MYSQL_DSN = 'mysql:host=localhost;dbname=la_vela;charset=utf8mb4';
const MYSQL_USER = '';
const MYSQL_PASSWORD = '';

const MENU_CATEGORIES = ['Appetizers', 'Meat', 'Fish', 'Tapas'];

$localConfig = [];
$localConfigPath = __DIR__ . '/config.local.php';
if (is_file($localConfigPath)) {
    $loadedLocalConfig = require $localConfigPath;
    if (is_array($loadedLocalConfig)) {
        $localConfig = $loadedLocalConfig;
    }
}

$adminUsername = getenv('LA_VELA_ADMIN_USERNAME');
$adminPasswordHash = getenv('LA_VELA_ADMIN_PASSWORD_HASH');
define(
    'ADMIN_USERNAME',
    is_string($adminUsername) && $adminUsername !== ''
        ? $adminUsername
        : (string) ($localConfig['admin_username'] ?? 'admin')
);
define(
    'ADMIN_PASSWORD_HASH',
    is_string($adminPasswordHash) && $adminPasswordHash !== ''
        ? $adminPasswordHash
        : (string) ($localConfig['admin_password_hash'] ?? '')
);

$googlePlacesApiKey = getenv('GOOGLE_PLACES_API_KEY');
$googlePlacesPlaceId = getenv('GOOGLE_PLACES_PLACE_ID');
define(
    'GOOGLE_PLACES_API_KEY',
    is_string($googlePlacesApiKey) && $googlePlacesApiKey !== ''
        ? $googlePlacesApiKey
        : (string) ($localConfig['google_places_api_key'] ?? '')
);
define(
    'GOOGLE_PLACES_PLACE_ID',
    is_string($googlePlacesPlaceId) && $googlePlacesPlaceId !== ''
        ? $googlePlacesPlaceId
        : (string) ($localConfig['google_places_place_id'] ?? 'ChIJIxzJ3GVhuhIRj9noWfH0LYs')
);

const GOOGLE_PLACES_TEXT_QUERY = 'Restaurante la Vela, Avinguda de la Platja 28, 17480 Roses, Spain';
const GOOGLE_REVIEWS_FALLBACK_URL = 'https://www.google.com/maps/search/?api=1&query=Restaurante%20la%20Vela%2C%20Avinguda%20de%20la%20Platja%2028%2C%2017480%20Roses%2C%20Spain';
