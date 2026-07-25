<?php
declare(strict_types=1);

require_once __DIR__ . '/auth.php';

admin_session_start();

if (admin_is_logged_in()) {
    header('Location: menu.php');
    exit;
}

$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    verify_csrf_token();

    $username = trim((string) ($_POST['username'] ?? ''));
    $password = (string) ($_POST['password'] ?? '');

    if (verify_admin_login($username, $password)) {
        session_regenerate_id(true);
        $_SESSION['admin_logged_in'] = true;
        header('Location: menu.php');
        exit;
    }

    $error = 'The username or password is not correct.';
}
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>La Vela Admin</title>
  <style>
    :root { color-scheme: light; --ink:#102d4a; --muted:#587087; --line:#dbe8f0; --sea:#0e5d86; --sky:#eef8fb; }
    * { box-sizing: border-box; }
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: var(--sky); color: var(--ink); font-family: Arial, sans-serif; }
    main { width: min(92vw, 420px); background: #fff; border: 1px solid var(--line); border-radius: 8px; padding: 28px; box-shadow: 0 20px 50px rgba(16,45,74,.12); }
    h1 { margin: 0 0 6px; font-size: 26px; }
    p { margin: 0 0 24px; color: var(--muted); }
    label { display: grid; gap: 7px; margin-bottom: 16px; font-weight: 700; }
    input { width: 100%; border: 1px solid var(--line); border-radius: 6px; padding: 12px 13px; font: inherit; }
    button { width: 100%; border: 0; border-radius: 999px; padding: 13px 18px; background: var(--sea); color: #fff; font: inherit; font-weight: 800; cursor: pointer; }
    .error { margin: 0 0 16px; padding: 11px 13px; border-radius: 6px; background: #fff0f0; color: #9b1c1c; }
  </style>
</head>
<body>
  <main>
    <h1>La Vela Admin</h1>
    <p>Log in to edit the full menu.</p>
    <?php if ($error !== ''): ?>
      <div class="error"><?= h($error) ?></div>
    <?php endif; ?>
    <form method="post">
      <input type="hidden" name="csrf_token" value="<?= h(csrf_token()) ?>">
      <label>
        Username
        <input name="username" autocomplete="username" required>
      </label>
      <label>
        Password
        <input type="password" name="password" autocomplete="current-password" required>
      </label>
      <button type="submit">Log in</button>
    </form>
  </main>
</body>
</html>
