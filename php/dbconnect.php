<?php
$servername = "localhost";
$username = "root";
$password = "0m2EzD45TYcNXXf";
$dbname = "solDB";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
  die("Connection failed: " . $conn->connect_error);
}