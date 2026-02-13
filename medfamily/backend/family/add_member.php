<?php
require "../config/database.php";
require "../utils/response.php";

$user_id = $_POST['user_id'];
$name = $_POST['name'];
$role = $_POST['role'];

$stmt = $conn->prepare("INSERT INTO family_members (user_id, name, role) VALUES (?, ?, ?,)"
);
$stmt->bind_param("iss", $user_id, $name, $role);

jsonResponse(["success" => 
$stmt->execute()]);