<?php
require "../config/database.php";
require "../utils/response.php";

$stmt = $conn->prepare(" INSERT INTO medications (member_id, name, schedule, dosage, notes) VALUES (?, ?, ?, ?, ?)");

$stmt->bind_param(
    "issss",
    $_POST['member_id'], 
    $_POST['name'],
    $_POST['schedule'],
    $_POST['dosage'],
    $_POST['notes'] 
);

jsonResponse(["success" => $stmt->execute()]);