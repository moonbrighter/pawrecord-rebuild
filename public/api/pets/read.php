<?php
session_start();
header("Content-Type: application/json");
require __DIR__ . "/../db.php";

if (!isset($_SESSION["user_id"])) {
  http_response_code(401);
  echo json_encode(["success" => false, "message" => "Not allowed!"]);
  exit();
}

$where = "";
$params = [];

if ($_SESSION["role"] === "owner") {
  $where = "WHERE p.owner_id = :owner_id";
  $params["owner_id"] = $_SESSION["user_id"];
}

$stmt = $pdo->prepare(
  "SELECT p.pet_id, p.name, p.species, p.breed, p.sex, p.birth_date,
          o.name AS owner_name,
          r.record_id,
          r.record_type,
          m.medication_name,
          r.administered_at,
          r.next_booster,
          CASE
            WHEN r.next_booster IS NULL THEN NULL
            WHEN r.next_booster < CURDATE() THEN 'overdue'
            WHEN r.next_booster <= CURDATE() + INTERVAL 3 DAY THEN 'due_soon'
            ELSE 'up_to_date'
          END AS booster_status,
          a.appt_id,
          a.reason      AS appt_reason,
          a.notes       AS appt_notes,
          a.requested_at,
          a.scheduled_at,
          a.status      AS appt_status,
          v.name        AS vet_name
  FROM pets p
  INNER JOIN users o ON p.owner_id = o.user_id
  LEFT JOIN health_records r ON r.record_id = (
    SELECT r2.record_id
    FROM health_records r2
    WHERE r2.pet_id = p.pet_id
    ORDER BY r2.administered_at DESC, r2.record_id DESC
    LIMIT 1
  )
  LEFT JOIN medications m ON r.med_id = m.med_id
  LEFT JOIN appointments a ON a.appt_id = (
    SELECT a2.appt_id
    FROM appointments a2
    WHERE a2.pet_id = p.pet_id
      AND a2.status IN ('pending', 'confirmed')
      AND (a2.scheduled_at IS NULL OR a2.scheduled_at >= NOW())
    ORDER BY a2.scheduled_at IS NULL, a2.scheduled_at ASC, a2.appt_id ASC
    LIMIT 1
  )
  LEFT JOIN users v ON a.vet_id = v.user_id
  $where
  ORDER BY p.name ASC",
);
$stmt->execute($params);
$pets = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode(["success" => true, "pets" => $pets]);
