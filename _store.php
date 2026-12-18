<?php
// Wspólny zapis danych Comro. Pliki leżą w katalogu _dane, którego serwer nie wydaje na zewnątrz:
// blokuje go .htaccess, a dodatkowo każdy plik zaczyna się od linii PHP kończącej skrypt.
if (basename($_SERVER['SCRIPT_FILENAME'] ?? '') === basename(__FILE__)) { http_response_code(404); exit; }

function comro_append(string $name, string $line): bool {
    $dir = __DIR__ . '/_dane';
    if (!is_dir($dir) && !mkdir($dir, 0700, true)) { return false; }
    $ht = $dir . '/.htaccess';
    if (!is_file($ht)) { file_put_contents($ht, "Require all denied\nDeny from all\n"); }
    $file = $dir . '/' . $name . '.php';
    if (!is_file($file)) { file_put_contents($file, "<?php exit; ?>\n", LOCK_EX); }
    return file_put_contents($file, $line . "\n", FILE_APPEND | LOCK_EX) !== false;
}
