<?php
$data = json_decode(file_get_contents("php://input"), true);

$file = "data/accordion.json";
if (!file_exists($file)) {
    echo json_encode(['status' => 'ok']);
    exit;
}

$json = json_decode(file_get_contents($file), true);
$json['items'] = array_values(
    array_filter($json['items'], fn($i) => $i['id'] != $data['id'])
);

file_put_contents($file, json_encode($json, JSON_PRETTY_PRINT));
echo json_encode(['status' => 'deleted']);