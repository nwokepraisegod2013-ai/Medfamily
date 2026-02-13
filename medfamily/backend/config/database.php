<?php 
$hostname = "localhost";      // Your DB host
$database = "medfamily"; // Your DB name
$username = "root";   // Your DB username
$password = "";   // Your DB password


$conn = new mysqli(hostname: "localhost",username: "root",password: "", database: "medfamily");
if ($conn->connect_error) {
    die("Database connection failed");
}
