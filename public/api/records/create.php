<?php
session_start();
header("Content-Type: application/json");
require __DIR__ . "/../db.php";

if (!isset($_SESSION["user_id"]) || $_SESSION["role"] !== "vet") {
  http_response_code(401);
  echo json_encode(["success" => false, "message" => "Not allowed!"]);
  exit();
}

$petId = (int) ($_POST["pet_id"] ?? 0);
$apptId = ($_POST["appt_id"] ?? "") !== "" ? (int) $_POST["appt_id"] : null;
$recordType = $_POST["record_type"] ?? "";
$medId = ($_POST["med_id"] ?? "") !== "" ? (int) $_POST["med_id"] : null;
$dose = trim($_POST["dose"] ?? "");
$batchNo = trim($_POST["batch_no"] ?? "");
$nextBooster = $_POST["next_booster"] ?? "";
$notes = trim($_POST["clinical_notes"] ?? "");

if (!in_array($recordType, ["vaccination", "treatment", "checkup"], true)) {
  http_response_code(400);
  echo json_encode(["success" => false, "message" => "Invalid record type."]);
  exit();
}

if ($nextBooster !== "" && !preg_match("/^\d{4}-\d{2}-\d{2}$/", $nextBooster)) {
  http_response_code(400);
  echo json_encode(["success" => false, "message" => "Invalid next due date."]);
  exit();
}

$stmt = $pdo->prepare("SELECT name, owner_id FROM pets WHERE pet_id = ?");
$stmt->execute([$petId]);
$pet = $stmt->fetch();

if (!$pet) {
  http_response_code(404);
  echo json_encode(["success" => false, "message" => "Pet not found."]);
  exit();
}

if ($apptId !== null) {
  $stmt = $pdo->prepare("SELECT status FROM appointments WHERE appt_id = ? AND pet_id = ?");
  $stmt->execute([$apptId, $petId]);
  $appointment = $stmt->fetch();

  if (!$appointment) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "That appointment doesn't belong to this pet."]);
    exit();
  }

  if (!in_array($appointment["status"], ["confirmed", "checked_in", "completed"], true)) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Records can't be logged for a {$appointment["status"]} appointment."]);
    exit();
  }
}

if ($medId === null && $recordType !== "checkup") {
  http_response_code(400);
  echo json_encode(["success" => false, "message" => "Pick a medication for a $recordType."]);
  exit();
}

if ($medId !== null) {
  $stmt = $pdo->prepare("SELECT medication_name FROM medications WHERE med_id = ?");
  $stmt->execute([$medId]);
  $medication = $stmt->fetch();

  if (!$medication) {
    http_response_code(404);
    echo json_encode(["success" => false, "message" => "Medication not found."]);
    exit();
  }

  $treatment = $medication["medication_name"];
} else {
  $treatment = ucfirst($recordType);
}

if ($medId !== null && $dose !== "") {
  $notes = "Dose: $dose." . ($notes !== "" ? " $notes" : "");
}

try {
  $pdo->beginTransaction();

  $stmt = $pdo->prepare(
    "INSERT INTO health_records
       (record_type, treatment, clinical_notes, batch_no, administered_at,
        next_booster, pet_id, user_id, med_id, appt_id)
     VALUES (?, ?, ?, ?, NOW(), ?, ?, ?, ?, ?)"
  );
  $stmt->execute([
    $recordType,
    $treatment,
    $notes !== "" ? $notes : null,
    $batchNo !== "" ? $batchNo : null,
    $nextBooster !== "" ? $nextBooster : null,
    $petId,
    $_SESSION["user_id"],
    $medId,
    $apptId,
  ]);
  $recordId = (int) $pdo->lastInsertId();

  if ($apptId !== null) {
    $stmt = $pdo->prepare(
      "UPDATE appointments
       SET status = 'completed'
       WHERE appt_id = ? AND status IN ('confirmed', 'checked_in')"
    );
    $stmt->execute([$apptId]);
  }

  $stmt = $pdo->prepare(
    "INSERT INTO notifications (type, message, user_id, pet_id, record_id)
     VALUES ('new_record', ?, ?, ?, ?)"
  );
  $stmt->execute([
    "A new health record ($treatment) was added for {$pet["name"]}.",
    $pet["owner_id"],
    $petId,
    $recordId,
  ]);

  $pdo->commit();
  echo json_encode(["success" => true, "record_id" => $recordId]);
} catch (PDOException $e) {
  $pdo->rollBack();
  http_response_code(500);
  echo json_encode(["success" => false, "message" => "Something went wrong on the server. Please try again."]);
}
