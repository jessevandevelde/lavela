<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');
header('Expires: 0');

function reviews_response(array $payload, int $status = 200): never
{
    http_response_code($status);
    echo json_encode($payload, JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function google_places_request(string $url, string $method, ?array $body, string $fieldMask): array
{
    $curl = curl_init($url);
    if ($curl === false) {
        throw new RuntimeException('Google Places request could not be initialized.');
    }

    $headers = [
        'Accept: application/json',
        'Content-Type: application/json',
        'X-Goog-Api-Key: ' . GOOGLE_PLACES_API_KEY,
        'X-Goog-FieldMask: ' . $fieldMask,
    ];
    $options = [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 12,
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_HTTPHEADER => $headers,
    ];

    if ($method === 'POST') {
        $options[CURLOPT_POST] = true;
        $options[CURLOPT_POSTFIELDS] = json_encode($body, JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES);
    }

    curl_setopt_array($curl, $options);
    $responseBody = curl_exec($curl);
    $status = (int) curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
    $curlError = curl_error($curl);
    curl_close($curl);

    if ($responseBody === false) {
        throw new RuntimeException('Google Places request failed: ' . $curlError);
    }

    $decoded = json_decode($responseBody, true, 512, JSON_THROW_ON_ERROR);
    if ($status < 200 || $status >= 300) {
        $message = (string) ($decoded['error']['message'] ?? 'Google Places returned an error.');
        throw new RuntimeException($message);
    }

    return $decoded;
}

function normalized_google_review(array $review): ?array
{
    $text = trim((string) ($review['text']['text'] ?? $review['originalText']['text'] ?? ''));
    if ($text === '') {
        return null;
    }

    $textLanguage = (string) ($review['text']['languageCode'] ?? '');
    $originalLanguage = (string) ($review['originalText']['languageCode'] ?? $textLanguage);

    return [
        'text' => $text,
        'rating' => max(0, min(5, (float) ($review['rating'] ?? 0))),
        'relative_time' => (string) ($review['relativePublishTimeDescription'] ?? ''),
        'author' => [
            'name' => (string) ($review['authorAttribution']['displayName'] ?? 'Google user'),
            'profile_url' => (string) ($review['authorAttribution']['uri'] ?? ''),
            'photo_url' => (string) ($review['authorAttribution']['photoUri'] ?? ''),
        ],
        'review_url' => (string) ($review['googleMapsUri'] ?? ''),
        'translated' => $textLanguage !== '' && $originalLanguage !== '' && $textLanguage !== $originalLanguage,
    ];
}

if (GOOGLE_PLACES_API_KEY === '') {
    reviews_response([
        'configured' => false,
        'reviews' => [],
        'all_reviews_url' => GOOGLE_REVIEWS_FALLBACK_URL,
        'error' => 'Google Places API is not configured.',
    ], 503);
}

$supportedLanguages = ['en', 'nl', 'es', 'fr'];
$language = strtolower((string) ($_GET['language'] ?? 'en'));
if (!in_array($language, $supportedLanguages, true)) {
    $language = 'en';
}

try {
    $placeFieldMask = 'id,displayName,formattedAddress,rating,userRatingCount,reviews,googleMapsLinks';

    if (GOOGLE_PLACES_PLACE_ID !== '') {
        $url = 'https://places.googleapis.com/v1/places/' . rawurlencode(GOOGLE_PLACES_PLACE_ID)
            . '?languageCode=' . rawurlencode($language);
        $place = google_places_request($url, 'GET', null, $placeFieldMask);
    } else {
        $response = google_places_request(
            'https://places.googleapis.com/v1/places:searchText',
            'POST',
            [
                'textQuery' => GOOGLE_PLACES_TEXT_QUERY,
                'includedType' => 'restaurant',
                'languageCode' => $language,
                'regionCode' => 'ES',
                'locationBias' => [
                    'circle' => [
                        'center' => ['latitude' => 42.2640592, 'longitude' => 3.1520315],
                        'radius' => 500.0,
                    ],
                ],
            ],
            'places.' . str_replace(',', ',places.', $placeFieldMask)
        );
        $place = $response['places'][0] ?? null;
        if (!is_array($place)) {
            throw new RuntimeException('La Vela was not found by Google Places.');
        }
    }

    $reviews = [];
    foreach ((array) ($place['reviews'] ?? []) as $review) {
        if (!is_array($review)) {
            continue;
        }
        $normalized = normalized_google_review($review);
        if ($normalized !== null) {
            $reviews[] = $normalized;
        }
        if (count($reviews) === 3) {
            break;
        }
    }

    reviews_response([
        'configured' => true,
        'place_id' => (string) ($place['id'] ?? GOOGLE_PLACES_PLACE_ID),
        'place_name' => (string) ($place['displayName']['text'] ?? 'Restaurante la Vela'),
        'rating' => isset($place['rating']) ? (float) $place['rating'] : null,
        'review_count' => isset($place['userRatingCount']) ? (int) $place['userRatingCount'] : null,
        'reviews' => $reviews,
        'all_reviews_url' => (string) ($place['googleMapsLinks']['reviewsUri'] ?? GOOGLE_REVIEWS_FALLBACK_URL),
    ]);
} catch (Throwable $error) {
    reviews_response([
        'configured' => true,
        'reviews' => [],
        'all_reviews_url' => GOOGLE_REVIEWS_FALLBACK_URL,
        'error' => APP_DEBUG ? $error->getMessage() : 'Google reviews are temporarily unavailable.',
    ], 502);
}
