<?php
require "../config/database.php";
require "../utils/response.php";

$email = $_POST['email'];
$password = $_POST['password'];

$result = $conn->query("SELECT * FROM users WHERE email='$email'");
$user = $result->fetch_assoc();

if ($user && password_verify($password, $user['password'])) {
    jsonResponse(["success" => true, "user_id" => $user['id']]);
}
jsonResponse(["success" => false]);