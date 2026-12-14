<?php
// HiTech HUD — receptor de estatísticas anônimas (coloque na sua hospedagem/VPS)
// Ex.: https://seudominio.com/hud/coletor.php  → use essa URL em ENDPOINT no instalador.
// Grava 1 linha JSON por envio em ../hud-dados/telemetria-AAAA-MM.jsonl (fora da web). NÃO guarda IP.
// Este arquivo só RECEBE dados: não existe nenhuma forma de ler os dados por ele.

header('Content-Type: application/json');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo '{"erro":"metodo"}'; exit; }

$raw = file_get_contents('php://input');
if ($raw === false || strlen($raw) > 4000) { http_response_code(413); echo '{"erro":"tamanho"}'; exit; }

$d = json_decode($raw, true);
if (!is_array($d) || empty($d['id']) || !preg_match('/^[a-f0-9-]{36}$/', $d['id'])) { http_response_code(400); echo '{"erro":"dados"}'; exit; }

// Só aceita os campos previstos (qualquer outra coisa é descartada)
$permitidos = ['id', 'versao', 'evento', 'mac', 'macos', 'cpu', 'ram_gb', 'cpu_media', 'temp_media', 'modelo_visual'];
$limpo = [];
foreach ($permitidos as $k) {
  if (isset($d[$k])) $limpo[$k] = is_numeric($d[$k]) ? $d[$k] + 0 : mb_substr((string)$d[$k], 0, 80);
}
$limpo['recebido_em'] = gmdate('c');

// Os dados ficam FORA da pasta pública (um nível acima de public_html), então ninguém consegue baixar pela web.
$dir = dirname(__DIR__) . '/hud-dados';
if (!is_dir($dir) && !@mkdir($dir, 0750, true)) {
  $dir = __DIR__ . '/dados'; // plano B: pasta local bloqueada por .htaccess
  if (!is_dir($dir)) mkdir($dir, 0750, true);
  file_put_contents($dir . '/.htaccess', "Require all denied\nDeny from all\n");
}
$arq = $dir . '/telemetria-' . gmdate('Y-m') . '.jsonl';
// Proteção contra abuso: no máximo 50 MB por mês
if (is_file($arq) && filesize($arq) > 50 * 1024 * 1024) { http_response_code(429); echo '{"erro":"limite"}'; exit; }
file_put_contents($arq, json_encode($limpo, JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX);
echo '{"ok":true}';
