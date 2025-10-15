<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

$dataDir = __DIR__ . '/../data/markdown';

if (!is_dir($dataDir)) {
    mkdir($dataDir, 0755, true);
}

$requestUri = $_SERVER['REQUEST_URI'];
$method = $_SERVER['REQUEST_METHOD'];

if ($requestUri === '/api/files' && $method === 'GET') {
    $files = array_values(array_filter(scandir($dataDir), fn($f) => str_ends_with($f, '.md')));
    echo json_encode($files);
} elseif (strpos($requestUri, '/api/file') === 0 && $method === 'GET') {
    $name = $_GET['name'] ?? '';
    $path = $dataDir . '/' . basename($name);
    $content = file_exists($path) ? file_get_contents($path) : '';
    echo json_encode(['content' => $content]);
} elseif ($requestUri === '/api/file' && $method === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    $name = $input['name'] ?? '';
    $content = $input['content'] ?? '';
    $path = $dataDir . '/' . basename($name);
    file_put_contents($path, $content);
    echo json_encode(['ok' => true]);
} elseif (strpos($requestUri, '/api/file') === 0 && $method === 'DELETE') {
    $name = $_GET['name'] ?? '';
    $path = $dataDir . '/' . basename($name);
    if (file_exists($path)) {
        unlink($path);
    }
    echo json_encode(['ok' => true]);
} else {
    http_response_code(404);
    echo json_encode(['error' => 'Not found']);
}
?>
