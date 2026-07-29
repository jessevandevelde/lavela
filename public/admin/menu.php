<?php
declare(strict_types=1);

require_once __DIR__ . '/auth.php';

require_admin();

$pdo = db();
$categories = menu_categories();
$errors = [];

function save_uploaded_menu_image(array $file): string
{
    if (($file['error'] ?? UPLOAD_ERR_NO_FILE) === UPLOAD_ERR_NO_FILE) {
        return '';
    }

    if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
        throw new RuntimeException('The image upload failed. Please try again.');
    }

    $temporaryPath = (string) ($file['tmp_name'] ?? '');
    $size = (int) ($file['size'] ?? 0);

    if ($size < 1 || $size > 5 * 1024 * 1024) {
        throw new RuntimeException('Images must be no larger than 5 MB.');
    }
    if ($temporaryPath === '' || !is_uploaded_file($temporaryPath)) {
        throw new RuntimeException('The uploaded file could not be verified.');
    }

    $imageInfo = @getimagesize($temporaryPath);
    if ($imageInfo === false) {
        throw new RuntimeException('The uploaded file is not a valid image.');
    }

    [$width, $height] = $imageInfo;
    if ($width < 1 || $height < 1 || $width > 8000 || $height > 8000 || ($width * $height) > 40000000) {
        throw new RuntimeException('The image dimensions are not allowed.');
    }

    $allowedTypes = [
        IMAGETYPE_JPEG => ['mime' => 'image/jpeg', 'extension' => 'jpg'],
        IMAGETYPE_PNG => ['mime' => 'image/png', 'extension' => 'png'],
        IMAGETYPE_WEBP => ['mime' => 'image/webp', 'extension' => 'webp'],
    ];
    $imageType = (int) ($imageInfo[2] ?? 0);
    $detectedMime = (new finfo(FILEINFO_MIME_TYPE))->file($temporaryPath);

    if (!isset($allowedTypes[$imageType]) || $detectedMime !== $allowedTypes[$imageType]['mime']) {
        throw new RuntimeException('Only genuine JPEG, PNG, or WebP images are allowed.');
    }

    $contents = file_get_contents($temporaryPath);
    $image = $contents === false ? false : @imagecreatefromstring($contents);
    if ($image === false) {
        throw new RuntimeException('The image data could not be decoded.');
    }

    $uploadDirectory = __DIR__ . '/../uploads';
    if (!is_dir($uploadDirectory) && !mkdir($uploadDirectory, 0755, true) && !is_dir($uploadDirectory)) {
        imagedestroy($image);
        throw new RuntimeException('The upload directory could not be created.');
    }

    $extension = $allowedTypes[$imageType]['extension'];
    $filename = bin2hex(random_bytes(16)) . '.' . $extension;
    $destination = $uploadDirectory . '/' . $filename;

    $saved = match ($imageType) {
        IMAGETYPE_JPEG => imagejpeg($image, $destination, 88),
        IMAGETYPE_PNG => imagepng($image, $destination, 7),
        IMAGETYPE_WEBP => imagewebp($image, $destination, 88),
        default => false,
    };
    imagedestroy($image);

    if (!$saved) {
        throw new RuntimeException('The validated image could not be saved.');
    }

    return 'uploads/' . $filename;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    verify_csrf_token();

    $action = (string) ($_POST['action'] ?? '');
    $id = max(0, (int) ($_POST['id'] ?? 0));

    try {
        if ($action === 'delete' && $id > 0) {
            $statement = $pdo->prepare('DELETE FROM menu_items WHERE id = :id');
            $statement->execute([':id' => $id]);
            header('Location: menu.php?saved=1');
            exit;
        }

        if ($action === 'toggle' && $id > 0) {
            $statement = $pdo->prepare('UPDATE menu_items SET is_active = CASE WHEN is_active = 1 THEN 0 ELSE 1 END, updated_at = CURRENT_TIMESTAMP WHERE id = :id');
            $statement->execute([':id' => $id]);
            header('Location: menu.php?saved=1');
            exit;
        }

        if ($action === 'save') {
            $category = (string) ($_POST['category'] ?? '');
            $name = trim((string) ($_POST['name'] ?? ''));
            $description = trim((string) ($_POST['description'] ?? ''));
            $price = trim((string) ($_POST['price'] ?? ''));
            $imageUrl = trim((string) ($_POST['image_url'] ?? ''));
            $sortOrder = (int) ($_POST['sort_order'] ?? 0);
            $isActive = isset($_POST['is_active']) ? 1 : 0;

            if (!in_array($category, $categories, true)) {
                $errors[] = 'Choose a valid category.';
            }
            if ($name === '') {
                $errors[] = 'Name is required.';
            }
            if ($price === '') {
                $errors[] = 'Price is required.';
            }

            if (isset($_FILES['image'])) {
                $uploadedImageUrl = save_uploaded_menu_image($_FILES['image']);
                if ($uploadedImageUrl !== '') {
                    $imageUrl = $uploadedImageUrl;
                }
            }

            if ($errors === []) {
                $params = [
                    ':category' => $category,
                    ':name' => $name,
                    ':description' => $description,
                    ':price' => $price,
                    ':image_url' => $imageUrl,
                    ':sort_order' => $sortOrder,
                    ':is_active' => $isActive,
                ];

                if ($id > 0) {
                    $params[':id'] = $id;
                    $statement = $pdo->prepare('
                        UPDATE menu_items
                        SET category = :category,
                            name = :name,
                            description = :description,
                            price = :price,
                            image_url = :image_url,
                            sort_order = :sort_order,
                            is_active = :is_active,
                            updated_at = CURRENT_TIMESTAMP
                        WHERE id = :id
                    ');
                    $statement->execute($params);
                } else {
                    $statement = $pdo->prepare('
                        INSERT INTO menu_items (category, name, description, price, image_url, sort_order, is_active)
                        VALUES (:category, :name, :description, :price, :image_url, :sort_order, :is_active)
                    ');
                    $statement->execute($params);
                }

                header('Location: menu.php?saved=1');
                exit;
            }
        }
    } catch (Throwable $error) {
        $errors[] = APP_DEBUG ? $error->getMessage() : 'The menu could not be saved.';
    }
}

$items = menu_items(false);

function category_options(array $categories, string $selected): string
{
    $html = '';
    foreach ($categories as $category) {
        $isSelected = $category === $selected ? ' selected' : '';
        $html .= '<option value="' . h($category) . '"' . $isSelected . '>' . h($category) . '</option>';
    }

    return $html;
}

function admin_image_src(string $imageUrl): string
{
    $imageUrl = trim($imageUrl);
    if ($imageUrl === '') {
        return '';
    }
    if (preg_match('#^https?://#i', $imageUrl) === 1 || str_starts_with($imageUrl, '/')) {
        return $imageUrl;
    }

    return '../' . ltrim($imageUrl, './');
}
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Edit Menu - La Vela Admin</title>
  <style>
    :root { color-scheme: light; --ink:#102d4a; --muted:#587087; --line:#dbe8f0; --sea:#0e5d86; --sky:#eef8fb; --paper:#fff; --danger:#9b1c1c; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--sky); color: var(--ink); font-family: Arial, sans-serif; }
    header { position: sticky; top: 0; z-index: 5; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 18px clamp(16px, 4vw, 42px); background: rgba(255,255,255,.94); border-bottom: 1px solid var(--line); }
    h1 { margin: 0; font-size: clamp(24px, 3vw, 34px); }
    main { width: min(1180px, 94vw); margin: 28px auto 56px; display: grid; gap: 22px; }
    a { color: var(--sea); font-weight: 800; text-decoration: none; }
    .notice, .error { padding: 13px 15px; border-radius: 6px; background: #fff; border: 1px solid var(--line); }
    .error { border-color: #ffd4d4; color: var(--danger); }
    .toolbar { display: flex; justify-content: space-between; gap: 14px; align-items: center; color: var(--muted); }
    .panel { background: var(--paper); border: 1px solid var(--line); border-radius: 8px; padding: clamp(16px, 3vw, 24px); box-shadow: 0 15px 35px rgba(16,45,74,.08); }
    .grid { display: grid; grid-template-columns: repeat(12, 1fr); gap: 12px; align-items: end; }
    label { display: grid; gap: 6px; font-size: 13px; font-weight: 800; color: var(--muted); }
    input, select, textarea { width: 100%; border: 1px solid var(--line); border-radius: 6px; padding: 10px 11px; font: inherit; color: var(--ink); background: #fff; }
    textarea { min-height: 72px; resize: vertical; }
    button { border: 0; border-radius: 999px; padding: 10px 15px; background: var(--sea); color: #fff; font: inherit; font-weight: 800; cursor: pointer; }
    .file-field { align-self: stretch; }
    .file-picker { position: relative; display: flex; align-items: center; min-height: 43px; overflow: hidden; border: 1px solid var(--line); border-radius: 8px; background: #fff; cursor: pointer; transition: border-color .18s ease, box-shadow .18s ease; }
    .file-picker:hover { border-color: #8eb9cc; box-shadow: 0 5px 16px rgba(14,93,134,.09); }
    .file-picker:focus-within { border-color: var(--sea); box-shadow: 0 0 0 3px rgba(14,93,134,.14); }
    .file-picker input { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
    .file-picker-button { align-self: stretch; display: inline-flex; align-items: center; gap: 8px; flex: 0 0 auto; padding: 0 15px; background: linear-gradient(135deg, var(--sea), #137da8); color: #fff; font-size: 13px; font-weight: 800; letter-spacing: .01em; }
    .file-picker-button::before { content: '↑'; display: grid; place-items: center; width: 20px; height: 20px; border-radius: 50%; background: rgba(255,255,255,.16); font-size: 15px; line-height: 1; }
    .file-picker-name { min-width: 0; padding: 0 13px; overflow: hidden; color: var(--muted); font-size: 13px; font-weight: 500; text-overflow: ellipsis; white-space: nowrap; }
    .file-help { color: var(--muted); font-size: 12px; font-weight: 500; }
    button.secondary { background: #eef6f9; color: var(--ink); }
    button.danger { background: var(--danger); color: #fff; }
    .span-1 { grid-column: span 1; }
    .span-2 { grid-column: span 2; }
    .span-3 { grid-column: span 3; }
    .span-4 { grid-column: span 4; }
    .span-5 { grid-column: span 5; }
    .span-6 { grid-column: span 6; }
    .span-8 { grid-column: span 8; }
    .span-12 { grid-column: span 12; }
    .active-check { display: flex; align-items: center; gap: 8px; min-height: 41px; color: var(--ink); }
    .active-check input { width: auto; }
    .item { display: grid; gap: 14px; padding: 18px 0; border-top: 1px solid var(--line); }
    .item:first-child { border-top: 0; padding-top: 0; }
    .item-preview { display: flex; align-items: center; gap: 13px; min-width: 0; padding: 10px; border: 1px solid var(--line); border-radius: 10px; background: linear-gradient(135deg, #f7fbfd, #eef8fb); }
    .item-preview-frame { position: relative; flex: 0 0 88px; width: 88px; height: 70px; overflow: hidden; border-radius: 8px; background: linear-gradient(135deg, var(--sea), #59aec7); box-shadow: 0 7px 18px rgba(16,45,74,.16); }
    .item-preview-frame img { width: 100%; height: 100%; display: block; object-fit: cover; }
    .item-preview-fallback { width: 100%; height: 100%; display: grid; place-items: center; padding: 8px; color: rgba(255,255,255,.92); font-size: 11px; font-weight: 800; line-height: 1.25; text-align: center; text-transform: uppercase; letter-spacing: .06em; }
    .item-preview-copy { min-width: 0; }
    .item-preview-copy strong { display: block; overflow: hidden; color: var(--ink); font-size: 13px; text-overflow: ellipsis; white-space: nowrap; }
    .item-preview-copy span { display: block; margin-top: 4px; color: var(--muted); font-size: 12px; line-height: 1.35; }
    .item-actions { display: flex; justify-content: flex-end; gap: 9px; flex-wrap: wrap; }
    .muted { color: var(--muted); }
    @media (max-width: 760px) {
      header { align-items: flex-start; flex-direction: column; }
      .toolbar { align-items: flex-start; flex-direction: column; }
      .grid > * { grid-column: 1 / -1 !important; }
      .item-actions { justify-content: flex-start; }
    }
  </style>
</head>
<body>
  <header>
    <div>
      <h1>Edit Full Menu</h1>
      <div class="muted">Item names and descriptions stay in English on every language version. Categories are translated automatically.</div>
    </div>
    <a href="logout.php">Log out</a>
  </header>

  <main>
    <?php if (isset($_GET['saved'])): ?>
      <div class="notice">Saved.</div>
    <?php endif; ?>
    <?php foreach ($errors as $error): ?>
      <div class="error"><?= h($error) ?></div>
    <?php endforeach; ?>

    <section class="panel">
      <div class="toolbar">
        <h2>Add Menu Item</h2>
        <span>Leave image URL empty to use the category placeholder image.</span>
      </div>
      <form method="post" enctype="multipart/form-data" class="grid">
        <input type="hidden" name="csrf_token" value="<?= h(csrf_token()) ?>">
        <input type="hidden" name="action" value="save">
        <label class="span-2">Category
          <select name="category"><?= category_options($categories, 'Tapas') ?></select>
        </label>
        <label class="span-4">Name <span class="muted">(English)</span>
          <input name="name" required>
        </label>
        <label class="span-2">Price
          <input name="price" placeholder="€ 9,50" required>
        </label>
        <label class="span-2">Sort
          <input name="sort_order" type="number" value="100">
        </label>
        <label class="span-2 active-check">
          <input type="checkbox" name="is_active" checked> Active
        </label>
        <label class="span-8">Description <span class="muted">(English, optional)</span>
          <textarea name="description"></textarea>
        </label>
        <label class="span-4 file-field">Image
          <span class="file-picker">
            <input name="image" type="file" accept="image/jpeg,image/png,image/webp">
            <span class="file-picker-button">Choose image</span>
            <span class="file-picker-name">No file selected</span>
          </span>
          <span class="file-help">JPEG, PNG or WebP · maximum 5 MB</span>
        </label>
        <input type="hidden" name="image_url" value="">
        <div class="span-12 item-actions">
          <button type="submit">Add item</button>
        </div>
      </form>
    </section>

    <section class="panel">
      <div class="toolbar">
        <h2>Current Items</h2>
        <span><?= count($items) ?> items</span>
      </div>

      <?php foreach ($items as $item): ?>
        <article class="item">
          <?php $currentImageSrc = admin_image_src((string) $item['image_url']); ?>
          <div class="item-preview" data-image-preview>
            <div class="item-preview-frame">
              <?php if ($currentImageSrc !== ''): ?>
                <img src="<?= h($currentImageSrc) ?>" alt="Current image for <?= h($item['name']) ?>">
              <?php else: ?>
                <span class="item-preview-fallback"><?= h($item['category']) ?></span>
              <?php endif; ?>
            </div>
            <div class="item-preview-copy">
              <strong><?= $currentImageSrc !== '' ? 'Current custom image' : 'Current category image' ?></strong>
              <span><?= $currentImageSrc !== '' ? h(basename((string) $item['image_url'])) : 'Upload an image below to replace the frontend category image.' ?></span>
            </div>
          </div>
          <form method="post" enctype="multipart/form-data" class="grid">
            <input type="hidden" name="csrf_token" value="<?= h(csrf_token()) ?>">
            <input type="hidden" name="action" value="save">
            <input type="hidden" name="id" value="<?= h($item['id']) ?>">
            <label class="span-2">Category
              <select name="category"><?= category_options($categories, $item['category']) ?></select>
            </label>
            <label class="span-4">Name <span class="muted">(English)</span>
              <input name="name" value="<?= h($item['name']) ?>" required>
            </label>
            <label class="span-2">Price
              <input name="price" value="<?= h($item['price']) ?>" required>
            </label>
            <label class="span-2">Sort
              <input name="sort_order" type="number" value="<?= h($item['sort_order']) ?>">
            </label>
            <label class="span-2 active-check">
              <input type="checkbox" name="is_active" <?= $item['is_active'] ? 'checked' : '' ?>> Active
            </label>
            <label class="span-8">Description <span class="muted">(English, optional)</span>
              <textarea name="description"><?= h($item['description']) ?></textarea>
            </label>
            <label class="span-4 file-field">Replace image
              <span class="file-picker">
                <input name="image" type="file" accept="image/jpeg,image/png,image/webp">
                <span class="file-picker-button">Choose image</span>
                <span class="file-picker-name">Keep current image</span>
              </span>
              <span class="file-help">JPEG, PNG or WebP · maximum 5 MB</span>
            </label>
            <input type="hidden" name="image_url" value="<?= h($item['image_url']) ?>">
            <div class="span-12 item-actions">
              <button type="submit">Save</button>
            </div>
          </form>
          <div class="item-actions">
            <form method="post">
              <input type="hidden" name="csrf_token" value="<?= h(csrf_token()) ?>">
              <input type="hidden" name="action" value="toggle">
              <input type="hidden" name="id" value="<?= h($item['id']) ?>">
              <button type="submit" class="secondary"><?= $item['is_active'] ? 'Hide' : 'Show' ?></button>
            </form>
            <form method="post" onsubmit="return confirm('Delete this menu item?');">
              <input type="hidden" name="csrf_token" value="<?= h(csrf_token()) ?>">
              <input type="hidden" name="action" value="delete">
              <input type="hidden" name="id" value="<?= h($item['id']) ?>">
              <button type="submit" class="danger">Delete</button>
            </form>
          </div>
        </article>
      <?php endforeach; ?>
    </section>
  </main>
  <script>
    document.querySelectorAll('.file-picker input[type="file"]').forEach((input) => {
      input.addEventListener('change', () => {
        const file = input.files?.[0];
        const filename = file?.name;
        const label = input.closest('.file-picker')?.querySelector('.file-picker-name');
        if (label) label.textContent = filename || (input.closest('article') ? 'Keep current image' : 'No file selected');

        const preview = input.closest('article')?.querySelector('[data-image-preview]');
        if (!file || !preview) return;
        const frame = preview.querySelector('.item-preview-frame');
        const heading = preview.querySelector('.item-preview-copy strong');
        const detail = preview.querySelector('.item-preview-copy span');
        const objectUrl = URL.createObjectURL(file);
        frame.innerHTML = `<img src="${objectUrl}" alt="Selected image preview">`;
        frame.querySelector('img')?.addEventListener('load', () => URL.revokeObjectURL(objectUrl), { once: true });
        if (heading) heading.textContent = 'New image selected';
        if (detail) detail.textContent = filename;
      });
    });
  </script>
</body>
</html>
