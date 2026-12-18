<?php
// Comro: automatyczne wdrożenie strony z GitHuba (gałąź main repozytorium czarnymwkp/comro-www).
// Uruchamiane tylko przez cron (CLI). Wywołanie z przeglądarki nic nie robi.
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }

$zipUrl = 'https://codeload.github.com/czarnymwkp/comro-www/zip/refs/heads/main';
$target = __DIR__;
$tmp = sys_get_temp_dir() . '/comro-deploy-' . getmypid() . '.zip';

$data = false;
if (function_exists('curl_init')) {
    $ch = curl_init($zipUrl);
    curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => true, CURLOPT_TIMEOUT => 60, CURLOPT_USERAGENT => 'comro-deploy']);
    $data = curl_exec($ch);
    if (curl_getinfo($ch, CURLINFO_HTTP_CODE) !== 200) { $data = false; }
    curl_close($ch);
} elseif (ini_get('allow_url_fopen')) {
    $data = @file_get_contents($zipUrl);
}
if (!$data) { fwrite(STDERR, "Nie udało się pobrać paczki\n"); exit(1); }

// Pomijamy wdrożenie, jeśli paczka się nie zmieniła.
$hash = sha1($data);
$hashFile = $target . '/.deploy-hash';
if (is_file($hashFile) && trim(file_get_contents($hashFile)) === $hash) { exit(0); }

file_put_contents($tmp, $data);
$zip = new ZipArchive();
if ($zip->open($tmp) !== true) { fwrite(STDERR, "Uszkodzona paczka\n"); @unlink($tmp); exit(1); }

for ($i = 0; $i < $zip->numFiles; $i++) {
    $name = $zip->getNameIndex($i);
    $rel = preg_replace('#^[^/]+/#', '', $name); // usuń katalog główny archiwum
    if ($rel === '' || str_contains($rel, '..') || $rel === 'README.md' || $rel === 'deploy.php') { continue; }
    $dest = $target . '/' . $rel;
    if (str_ends_with($name, '/')) { if (!is_dir($dest)) { mkdir($dest, 0755, true); } continue; }
    if (!is_dir(dirname($dest))) { mkdir(dirname($dest), 0755, true); }
    file_put_contents($dest, $zip->getFromIndex($i));
}
$zip->close();
@unlink($tmp);
file_put_contents($hashFile, $hash);
echo "Wdrożono " . date('c') . "\n";
