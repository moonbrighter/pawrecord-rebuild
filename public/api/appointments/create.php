<?php
session_start();
header("Content-Type: application/json");
require __DIR__ . "/../db.php";

if (!isset($_SESSION["user_id"]) || $_SESSION["role"] !== "owner") {
  http_response_code(401);
  echo json_encode(["success" => false, "message" => "Not allowed!"]);
  exit();
}

$reasons = [
  "wellness_checkup", "vaccination", "booster", "follow_up", "spay_or_neuter",
  "injury", "illness", "behavior_concern", "other",
];
$timeSlots = [
  "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00",
];

$petId = (int) ($_POST["pet_id"] ?? 0);
$reason = $_POST["reason"] ?? "";
$date = $_POST["date"] ?? "";
$time = $_POST["time"] ?? "";
$notes = trim($_POST["notes"] ?? "");

if (!in_array($reason, $reasons, true)) {
  http_response_code(400);
  echo json_encode(["success" => false, "message" => "Invalid reason."]);
  exit();
}

$parsedDate = DateTime::createFromFormat("!Y-m-d", $date);

if (!$parsedDate || $parsedDate->format("Y-m-d") !== $date) {
  http_response_code(400);
  echo json_encode(["success" => false, "message" => "Pick a valid date."]);
  exit();
}

if (!in_array($time, $timeSlots, true)) {
  http_response_code(400);
  echo json_encode(["success" => false, "message" => "Pick a time slot."]);
  exit();
}

$requestedAt = "$date $time:00";

try {
  $stmt = $pdo->prepare("SELECT pet_id FROM pets WHERE pet_id = ? AND owner_id = ?");
  $stmt->execute([$petId, $_SESSION["user_id"]]);

  if (!$stmt->fetch()) {
    http_response_code(404);
    echo json_encode(["success" => false, "message" => "Pet not found."]);
    exit();
  }

  $stmt = $pdo->prepare("SELECT CAST(? AS DATETIME) > NOW()");
  $stmt->execute([$requestedAt]);

  if (!$stmt->fetchColumn()) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "That time has already passed."]);
    exit();
  }

  $stmt = $pdo->prepare(
    "SELECT appt_id FROM appointments
     WHERE pet_id = ?
       AND status IN ('pending', 'confirmed')
       AND COALESCE(scheduled_at, requested_at) = ?"
  );
  $stmt->execute([$petId, $requestedAt]);

  if ($stmt->fetch()) {
    http_response_code(409);
    echo json_encode(["success" => false, "message" => "This pet already has an appointment at that time."]);
    exit();
  }

  $stmt = $pdo->prepare(
    "INSERT INTO appointments (reason, notes, requested_at, status, pet_id)
     VALUES (?, ?, ?, 'pending', ?)"
  );
  $stmt->execute([$reason, $notes !== "" ? $notes : null, $requestedAt, $petId]);

  echo json_encode(["success" => true, "appt_id" => (int) $pdo->lastInsertId()]);
} catch (PDOException $e) {
  http_response_code(500);
  echo json_encode(["success" => false, "message" => "Something went wrong on the server. Please try again."]);
}
