<?php
declare(strict_types=1);

require_once __DIR__ . '/../api/db.php';

function admin_session_start(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) {
        return;
    }

    session_set_cookie_params([
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
    session_start();
}

function h($value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
}

function verify_admin_login(string $username, string $password): bool
{
    return hash_equals(DEFAULT_ADMIN_USERNAME, $username)
        && hash_equals(DEFAULT_ADMIN_PASSWORD, $password);
}

function admin_is_logged_in(): bool
{
    admin_session_start();

    return isset($_SESSION['admin_logged_in']) && $_SESSION['admin_logged_in'] === true;
}

function require_admin(): void
{
    if (admin_is_logged_in()) {
        return;
    }

    header('Location: index.php');
    exit;
}

function csrf_token(): string
{
    admin_session_start();

    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }

    return $_SESSION['csrf_token'];
}

function verify_csrf_token(): void
{
    $postedToken = $_POST['csrf_token'] ?? '';

    if (!is_string($postedToken) || !hash_equals(csrf_token(), $postedToken)) {
        http_response_code(403);
        exit('Invalid security token.');
    }
}
