<?php
// Licznik odsłon bez cookies i bez danych osobowych: nie zapisuje adresu IP ani identyfikatorów.
// Zapisuje tylko: godzinę, ścieżkę, domenę źródła i typ urządzenia. Plik: _dane/odslony-RRRR-MM.php
require __DIR__ . '/_store.php';
http_response_code(204);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { exit; }
$ua = $_SERVER['HTTP_USER_AGENT'] ?? '';
if ($ua === '' || preg_match('/bot|crawl|spider|preview|monitor|headless/i', $ua)) { exit; }
$path = substr(preg_replace('/[^a-zA-Z0-9\/_\-]/', '', $_POST['p'] ?? '/'), 0, 80);
$refHost = parse_url($_POST['r'] ?? '', PHP_URL_HOST) ?: '';
$refHost = substr(preg_replace('/[^a-zA-Z0-9.\-]/', '', $refHost), 0, 80);
if ($refHost === ($_SERVER['HTTP_HOST'] ?? '')) { $refHost = ''; }
$device = preg_match('/Mobi|Android|iPhone/i', $ua) ? 'telefon' : 'komputer';
comro_append('odslony-' . date('Y-m'), date('Y-m-d H:00') . ",$path,$refHost,$device");
