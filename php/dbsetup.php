<?php
// Create connection
include 'dbconnect.php';

// Create database
$sql = "CREATE DATABASE IF NOT EXISTS solDB";
if ($conn->query($sql) === TRUE) {
} else {
  echo "Error creating database: " . $conn->error;
}

// Create table
$sql = "CREATE TABLE IF NOT EXISTS pages(
    id INT(6) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    pagename VARCHAR(15) NOT NULL,
    UNIQUE (pagename))";
if ($conn->query($sql) === TRUE) {
  } else {
    echo "Error creating table: " . $conn->error;
  }

// Populate database
$arrFiles = array();
$dirPath = "./assets/pages";
$files = glob($dirPath . "/*");
foreach ($files as $file) {
    if (is_file($file)) {
        $pagename = basename($file);
        $sql = "insert ignore into pages(pagename) values ('$pagename')";
        if ($conn->query($sql) === TRUE) {
          } else {
            echo "Error adding page: " . $conn->error;
          }
    }
}

$conn->close();