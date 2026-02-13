<?php

require "../config/database.php";
require "../utils/response.php";

$user_id = $_GET['user_id'];
$result = $conn->query("SELECT * FROM family_members WHERE user_id=$user_id");
jsonResponse($result->fetch_all(MYSQLI_ASSOC));