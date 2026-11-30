<?php
session_start();
header("Content-Type: application/json");
require __DIR__ . "/../db.php";

if (!isset($_SESSION["user_id"]) || $_SESSION["role"] !== "vet") {
  http_response_code(401);
  echo json_encode(["success" => false, "message" => "Not allowed!"]);
  exit();
}

$stmt = $pdo->prepare("SELECT med_id, medication_name FROM medications ORDER BY medication_name ASC");
$stmt->execute();
$medications = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode(["success" => true, "medications" => $medications]);
