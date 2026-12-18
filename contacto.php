<?php
// Contact form handler. Sends the message to the address below with PHP mail().
// Anti-spam: hidden honeypot field, minimum fill time, link limit, per-IP rate limit.
declare(strict_types=1);

const TO = 'cook@decastro.pt';
const MIN_SECONDS = 4;      // humans take longer than this to fill the form
const MAX_PER_HOUR = 5;     // per IP
const MAX_LINKS = 2;

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function done(int $code, string $status): void {
  http_response_code($code);
  echo json_encode(['status' => $status]);
  exit;
}
function field(string $k, int $max): string {
  $v = isset($_POST[$k]) && is_string($_POST[$k]) ? trim($_POST[$k]) : '';
  return function_exists('mb_substr') ? mb_substr($v, 0, $max, 'UTF-8') : substr($v, 0, $max);
}
function oneLine(string $v): string {
  return trim(preg_replace('/[\r\n\t]+/', ' ', $v));
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') done(405, 'method');

// Only accept posts coming from this site.
$host = $_SERVER['HTTP_HOST'] ?? '';
$origin = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== $host) done(403, 'origin');

$nome     = oneLine(field('nome', 120));
$email    = oneLine(field('email', 200));
$telefone = oneLine(field('telefone', 40));
$mensagem = field('mensagem', 5000);
$rgpd     = field('rgpd', 10);
$trap     = field('website', 200);
$elapsed  = (int) field('t', 20);   // ms between opening the page and sending, measured in the browser

// Bots: pretend it worked so they do not retry.
if ($trap !== '') done(200, 'ok');
if ($elapsed < MIN_SECONDS * 1000) done(200, 'ok');

if ($nome === '' || $mensagem === '' || $rgpd === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) done(400, 'invalid');
if (preg_match_all('~https?://|www\.~i', $mensagem) > MAX_LINKS) done(200, 'ok');

// Rate limit per IP (hashed, kept in the system temp folder for one hour).
$ip = $_SERVER['REMOTE_ADDR'] ?? '';
$file = sys_get_temp_dir() . '/mcs-form-' . hash('sha256', $ip . __FILE__);
$now = time();
$hits = [];
if (is_file($file)) {
  $hits = array_filter(array_map('intval', explode(',', (string) file_get_contents($file))), fn($h) => $h > $now - 3600);
}
if (count($hits) >= MAX_PER_HOUR) done(429, 'limit');
$hits[] = $now;
file_put_contents($file, implode(',', $hits), LOCK_EX);

$subject = 'Mensagem do site: ' . $nome;
$body = "Nome: $nome\nEmail: $email\n" . ($telefone !== '' ? "Telefone: $telefone\n" : '')
  . "\n$mensagem\n\n--\nEnviado pelo formulário de contacto do site, " . date('d/m/Y H:i') . ".\n";

$domain = preg_replace('/^www\./', '', preg_replace('/[^a-z0-9.\-]/i', '', $host)) ?: 'localhost';
$headers = implode("\r\n", [
  'From: =?UTF-8?B?' . base64_encode('Site Miguel Castro e Silva') . "?= <site@$domain>",
  "Reply-To: $email",
  'MIME-Version: 1.0',
  'Content-Type: text/plain; charset=UTF-8',
  'Content-Transfer-Encoding: 8bit',
]);

$ok = mail(TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers, "-f site@$domain");
done($ok ? 200 : 500, $ok ? 'ok' : 'error');
