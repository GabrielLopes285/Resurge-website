<?php
include 'dbconnect.php';

$sql = "SELECT pagename FROM pages ORDER BY id DESC LIMIT 1";
$result = $conn->query($sql);

if ($result && $row = $result->fetch_assoc()) {
    echo $row['pagename'];
} else {
    echo "Error: " . $conn->error;
}

$conn->close();
