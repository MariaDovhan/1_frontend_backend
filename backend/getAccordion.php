<?php
header('Content-Type: application/json');

$file = "data/accordion.json";
if (!file_exists($file)) {
    echo json_encode(['items' => []]);
    exit;
}

$json = json_decode(file_get_contents($file), true);
if (!$json || !isset($json['items'])) {
    echo json_encode(['items' => []]);
    exit;
}

echo json_encode($json);