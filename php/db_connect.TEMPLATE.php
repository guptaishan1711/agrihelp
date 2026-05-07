<?php
/* ============================================
   db_connect.TEMPLATE.php
   ============================================
   THIS FILE IS SAFE TO UPLOAD TO GITHUB.
   
   HOW TO USE:
   1. Copy this file and rename it: db_connect.php
   2. Fill in YOUR actual database credentials below
   3. NEVER upload db_connect.php to GitHub
      (it is listed in .gitignore)
   ============================================ */

define('DB_HOST', 'localhost');        // Usually 'localhost'
define('DB_USER', 'YOUR_DB_USER');     // e.g. 'root'
define('DB_PASS', 'YOUR_DB_PASSWORD'); // e.g. '' for XAMPP default
define('DB_NAME', 'kisanmitra_db');    // Must match database you created

$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);

if ($conn->connect_error) {
    die(json_encode([
        'success' => false,
        'message' => 'Database connection failed. Please check your credentials.'
    ]));
}

$conn->set_charset('utf8mb4');

function safe_query($conn, $sql, $types = '', $params = []) {
    $stmt = $conn->prepare($sql);
    if (!$stmt) return false;
    if ($types && $params) {
        $stmt->bind_param($types, ...$params);
    }
    $stmt->execute();
    return $stmt;
}
?>
