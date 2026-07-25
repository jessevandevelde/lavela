<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

function db(): PDO
{
    static $pdo = null;

    if ($pdo instanceof PDO) {
        return $pdo;
    }

    if (DB_DRIVER === 'mysql') {
        $pdo = new PDO(MYSQL_DSN, MYSQL_USER, MYSQL_PASSWORD, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]);
    } else {
        $directory = dirname(SQLITE_PATH);
        if (!is_dir($directory)) {
            mkdir($directory, 0755, true);
        }

        $pdo = new PDO('sqlite:' . SQLITE_PATH, null, null, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]);
    }

    initialize_menu_schema($pdo);
    seed_menu_if_empty($pdo);

    return $pdo;
}

function menu_categories(): array
{
    return MENU_CATEGORIES;
}

function initialize_menu_schema(PDO $pdo): void
{
    if (DB_DRIVER === 'mysql') {
        $pdo->exec("
            CREATE TABLE IF NOT EXISTS menu_items (
                id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
                category VARCHAR(40) NOT NULL,
                name VARCHAR(190) NOT NULL,
                description TEXT NOT NULL,
                price VARCHAR(40) NOT NULL,
                image_url VARCHAR(500) NOT NULL DEFAULT '',
                sort_order INT NOT NULL DEFAULT 0,
                is_active TINYINT(1) NOT NULL DEFAULT 1,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
        ");
        return;
    }

    $pdo->exec("
        CREATE TABLE IF NOT EXISTS menu_items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            category TEXT NOT NULL,
            name TEXT NOT NULL,
            description TEXT NOT NULL,
            price TEXT NOT NULL,
            image_url TEXT NOT NULL DEFAULT '',
            sort_order INTEGER NOT NULL DEFAULT 0,
            is_active INTEGER NOT NULL DEFAULT 1,
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
            updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
    ");
}

function seed_menu_if_empty(PDO $pdo): void
{
    $count = (int) $pdo->query('SELECT COUNT(*) FROM menu_items')->fetchColumn();
    if ($count > 0) {
        return;
    }

    $items = [
        ['Appetizers', 'Mixed Salad', '', '€ 7,00'],
        ['Appetizers', 'Duck Salad', '', '€ 14,90'],
        ['Appetizers', 'Burrata Salad', '', '€ 9,90'],
        ['Appetizers', 'Fish Salad', '', '€ 11,90'],
        ['Appetizers', 'Goat Cheese Salad', '', '€ 11,90'],
        ['Appetizers', 'Caesar Salad', '', '€ 12,90'],
        ['Appetizers', 'Carpaccio', '', '€ 6,00'],
        ['Appetizers', 'Meat Carpaccio', '', '€ 11,50'],
        ['Appetizers', 'Fish Carpaccio', '', '€ 13,00'],
        ['Appetizers', 'Fish Soup', '', '€ 7,50'],
        ['Appetizers', 'Bread with Allioli', '', '€ 3,50'],
        ['Meat', 'Lasagna', '', '€ 11,00'],
        ['Meat', 'Mixed Brochette', '', '€ 18,90'],
        ['Meat', 'Chicken Brochette', '', '€ 17,90'],
        ['Meat', 'Hamburger Royal (250 g)', '', '€ 17,90'],
        ['Meat', 'Bavette', '', '€ 16,40'],
        ['Meat', 'Entrecôte', '', '€ 22,40'],
        ['Meat', 'Rib Steak', '', '€ 25,50'],
        ['Meat', 'Lamb Chop', '', '€ 18,90'],
        ['Meat', 'Steak Tartare', '', '€ 22,30'],
        ['Meat', 'Duck Breast', '', '€ 19,90'],
        ['Meat', 'Tenderloin Rossini (200 g)', '', '€ 24,90'],
        ['Meat', 'Tenderloin (200 g)', '', '€ 22,90'],
        ['Meat', 'Schnitzel', '', '€ 11,90'],
        ['Meat', 'Pork Tenderloin', '', '€ 15,90'],
        ['Fish', 'Paella Royale', '', '€ 17,90'],
        ['Fish', 'Fish Brochette', '', '€ 20,90'],
        ['Fish', 'Mixed Grilled Fish', '', '€ 27,00'],
        ['Fish', 'Salmon Steak', '', '€ 16,90'],
        ['Fish', 'Fish Tartare', '', '€ 23,20'],
        ['Fish', 'Cod', '', '€ 16,90'],
        ['Fish', 'Zarzuela', '', '€ 16,90'],
        ['Fish', 'Mussels', '', '€ 13,90'],
        ['Fish', 'Tuna Steak', '', '€ 16,60'],
        ['Fish', 'Dorado', '', '€ 18,90'],
        ['Fish', 'Sole', '', '€ 22,90'],
        ['Fish', 'Calamari', '', '€ 16,90'],
        ['Fish', 'Gambas', '', '€ 19,90'],
        ['Tapas', 'Calamares', '', '€ 12,50'],
        ['Tapas', 'Chipirones', '', '€ 13,90'],
        ['Tapas', 'Mushrooms with Allioli', '', '€ 7,90'],
        ['Tapas', 'Mussels with Allioli', '', '€ 11,90'],
        ['Tapas', 'Catalan Mussels', '', '€ 8,70'],
        ['Tapas', 'Patatas Bravas', '', '€ 4,80'],
        ['Tapas', 'Padrón Peppers', '', '€ 5,50'],
        ['Tapas', 'Bread with Tomato', '', '€ 3,80'],
        ['Tapas', 'Mixed Tapas', '', '€ 16,90'],
        ['Tapas', 'Mixed Cheese', '', '€ 11,40'],
        ['Tapas', 'Ham Plate', '', '€ 9,80'],
        ['Tapas', 'Tortilla', '', '€ 6,50'],
        ['Tapas', 'Clams', '', '€ 11,90'],
        ['Tapas', 'Large Tapas Platter', '', '€ 30,00'],
        ['Tapas', 'Gambas', '', '€ 7,90'],
        ['Tapas', 'Ham Croquettes', '', '€ 6,90'],
        ['Tapas', 'Cheese Croquettes', '', '€ 6,90'],
        ['Tapas', 'Chorizo in Wine', '', '€ 8,50'],
        ['Tapas', 'Chicken Wings', '', '€ 10,90'],
    ];

    $statement = $pdo->prepare('
        INSERT INTO menu_items (category, name, description, price, image_url, sort_order, is_active)
        VALUES (:category, :name, :description, :price, :image_url, :sort_order, 1)
    ');

    foreach ($items as $index => $item) {
        $statement->execute([
            ':category' => $item[0],
            ':name' => $item[1],
            ':description' => $item[2],
            ':price' => $item[3],
            ':image_url' => '',
            ':sort_order' => ($index + 1) * 10,
        ]);
    }
}

function menu_items(bool $activeOnly = true): array
{
    $where = $activeOnly ? 'WHERE is_active = 1' : '';
    $statement = db()->query("
        SELECT id, category, name, description, price, image_url, sort_order, is_active
        FROM menu_items
        {$where}
        ORDER BY sort_order ASC, id ASC
    ");

    return array_map('normalize_menu_item', $statement->fetchAll());
}

function normalize_menu_item(array $row): array
{
    return [
        'id' => (int) $row['id'],
        'category' => (string) $row['category'],
        'name' => (string) $row['name'],
        'description' => (string) $row['description'],
        'price' => (string) $row['price'],
        'image_url' => (string) $row['image_url'],
        'sort_order' => (int) $row['sort_order'],
        'is_active' => (bool) $row['is_active'],
    ];
}
