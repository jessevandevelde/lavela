<?php
declare(strict_types=1);

require_once __DIR__ . '/../api/db.php';

function admin_session_start(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) {
        return;
    }

    ini_set('session.use_strict_mode', '1');
    session_set_cookie_params([
        'httponly' => true,
        'samesite' => 'Lax',
        'secure' => isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
    ]);
    session_start();
}

function h($value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
}

function verify_admin_login(string $username, string $password): bool
{
    if (ADMIN_PASSWORD_HASH === '') {
        return false;
    }

    $usernameMatches = hash_equals(ADMIN_USERNAME, $username);
    $passwordMatches = password_verify($password, ADMIN_PASSWORD_HASH);

    return $usernameMatches && $passwordMatches;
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
