<?php
// Zapis do bety Comro: dopisuje e-mail do pliku CSV poza katalogiem publicznym.
header('Content-Type: application/json; charset=utf-8');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); exit('{"ok":false}'); }
if (!empty($_POST['website'])) { exit('{"ok":true}'); } // pułapka na boty
$email = filter_var(trim($_POST['email'] ?? ''), FILTER_VALIDATE_EMAIL);
if (!$email || empty($_POST['consent'])) { http_response_code(422); exit('{"ok":false}'); }
$shop = substr(preg_replace('/[\r\n,;]+/', ' ', trim($_POST['shop'] ?? '')), 0, 200);
$dir = dirname(__DIR__) . '/comro-data';
if (!is_dir($dir)) { mkdir($dir, 0700, true); }
$ok = file_put_contents($dir . '/beta.csv', date('c') . ",$email,\"$shop\"\n", FILE_APPEND | LOCK_EX);
if ($ok === false) { http_response_code(500); exit('{"ok":false}'); }
echo '{"ok":true}';
