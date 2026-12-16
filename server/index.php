<?php
/**
 * Sirve la SPA (dist/index.html) agregando etiquetas para compartir en redes y buscadores.
 *
 * Los datos salen de la tabla lnk_seo, que completa el plugin lnk-seo de WordPress:
 *   lnk_seo(url VARCHAR(100) PRIMARY KEY, metadata TEXT)   metadata = {type,title,description,image}
 *
 * Reemplaza al index.php de 2017: misma idea, pero con consulta preparada (antes la URL
 * se pegaba en el SQL), usuario de solo lectura y valores escapados en el HTML.
 */

ini_set('default_charset', 'utf-8');
header('Content-Type: text/html; charset=UTF-8');

$sitio = rtrim(getenv('SEO_SITE_URL') ?: 'https://emmanozzi.org', '/');

// La clave en lnk_seo es la URL pública sin barra final (ej: https://emmanozzi.org/topico/emma-nozzi)
$ruta = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$url = rtrim($sitio . $ruta, '/');

$meta = [
    'url'         => $sitio,
    'type'        => 'website',
    'title'       => 'Museo Emma Nozzi',
    'description' => 'Sitio del Museo Emma Nozzi - Carmen de Patagones',
    'image'       => $sitio . '/public/assets/images/default.jpg',
];

mysqli_report(MYSQLI_REPORT_OFF);
$db = @new mysqli(getenv('SEO_DB_HOST') ?: 'data', getenv('SEO_DB_USER') ?: '', getenv('SEO_DB_PASSWORD') ?: '', getenv('SEO_DB_NAME') ?: 'museo');
if (!$db->connect_errno) {
    $db->set_charset('utf8mb4');
    $consulta = $db->prepare('SELECT url, metadata FROM lnk_seo WHERE url = ? LIMIT 1');
    if ($consulta) {
        $consulta->bind_param('s', $url);
        $consulta->execute();
        $consulta->bind_result($urlEncontrada, $metadata);
        if ($consulta->fetch()) {
            $datos = json_decode($metadata, true) ?: [];
            $meta['url'] = $urlEncontrada;
            foreach (['type', 'title', 'description', 'image'] as $campo) {
                if (!empty($datos[$campo])) {
                    $meta[$campo] = $datos[$campo];
                }
            }
        }
        $consulta->close();
    }
    $db->close();
}
// Si la base no responde, el sitio igual se sirve con las etiquetas por defecto.

$e = fn($v) => htmlspecialchars((string) $v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

$etiquetas = implode("\n    ", [
    '<meta property="og:url" content="' . $e($meta['url']) . '">',
    '<meta property="og:type" content="' . $e($meta['type']) . '">',
    '<meta property="og:title" content="' . $e($meta['title']) . '">',
    '<meta property="og:description" content="' . $e($meta['description']) . '">',
    '<meta property="og:image" content="' . $e($meta['image']) . '">',
    '<meta name="twitter:card" content="summary">',
    '<meta name="twitter:site" content="@emmanozzi">',
    '<meta name="twitter:title" content="' . $e($meta['title']) . '">',
    '<meta name="twitter:description" content="' . $e($meta['description']) . '">',
    '<meta name="twitter:image" content="' . $e($meta['image']) . '">',
    '<meta name="description" content="' . $e($meta['description']) . '">',
    '<meta itemprop="name" content="' . $e($meta['title']) . '">',
    '<meta itemprop="description" content="' . $e($meta['description']) . '">',
    '<meta itemprop="image" content="' . $e($meta['image']) . '">',
]);

$html = file_get_contents(__DIR__ . '/index.html');
$html = str_replace('<!-- SEO -->', $etiquetas, $html);
if ($meta['title'] !== 'Museo Emma Nozzi') {
    $html = preg_replace('#<title>.*?</title>#s', '<title>' . $e($meta['title']) . ' - Museo Emma Nozzi</title>', $html, 1);
}
echo $html;
