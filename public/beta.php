<?php
// Zapis na listę oczekujących Comro: e-mail trafia do chronionego pliku _dane/zapisy.php (format CSV).
require __DIR__ . '/_store.php';
header('Content-Type: application/json; charset=utf-8');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); exit('{"ok":false}'); }
if (!empty($_POST['website'])) { exit('{"ok":true}'); } // pułapka na boty
$email = filter_var(trim($_POST['email'] ?? ''), FILTER_VALIDATE_EMAIL);
if (!$email || strlen($email) > 200 || empty($_POST['consent'])) { http_response_code(422); exit('{"ok":false}'); }
$shop = substr(preg_replace('/[\r\n,;"]+/', ' ', trim($_POST['shop'] ?? '')), 0, 200);
$email = str_replace(['"', ',', ';'], '', $email);
if (!comro_append('zapisy', date('c') . ",$email,\"$shop\",zgoda")) { http_response_code(500); exit('{"ok":false}'); }
echo '{"ok":true}';
