<?php 
$data = json_decode(file_get_contents("php://input"), true);
$file = "data/accordion.json";
$json = file_exists($file) ? json_decode(file_get_contents($file), true) : ['items' => []];

$json['items'][] = $data['item'];
file_put_contents($file, json_encode($json, JSON_PRETTY_PRINT));

$versionFile = "data/version.txt";
$version = file_exists($versionFile) ? $version = (int)file_get_contents($versionFile) : 0;

file_put_contents($versionFile, ++$version);

echo json_encode(["status" => "success", "version" => $version]);