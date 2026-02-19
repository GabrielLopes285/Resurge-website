<?php
include 'dbconnect.php';
$imgdata = $_POST['imgdata'];

$sql = "SELECT id FROM pages WHERE pagename = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $imgdata);
$stmt->execute();
$stmt->bind_result($current);
$stmt->fetch();
$stmt->close();

$sql = "SELECT pagename FROM pages WHERE id < ? ORDER BY id DESC LIMIT 1";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $current);
$stmt->execute();
$stmt->bind_result($result);
$stmt->fetch();
$stmt->close();

if ($result) {
    echo $result;
} else {
    echo "1.png";
}

$conn->close();
