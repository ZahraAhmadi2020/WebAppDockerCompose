<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST');
header('Access-Control-Allow-Headers: Content-Type');

$pdo = new PDO('mysql:host=db;dbname=todo', 'root', 'secret');
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $stmt = $pdo->query('SELECT note FROM notes');
    $notes = $stmt->fetchAll(PDO::FETCH_COLUMN);
    echo json_encode($notes);
} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    $stmt = $pdo->prepare('INSERT INTO notes (note) VALUES (?)');
    $stmt->execute([$data['note']]);
    echo json_encode(['status' => 'success']);
}
