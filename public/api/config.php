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

const DEFAULT_ADMIN_USERNAME = 'admin';
const DEFAULT_ADMIN_PASSWORD = 'adminwachtwoord';

const MENU_CATEGORIES = ['Appetizers', 'Meat', 'Fish', 'Tapas'];
