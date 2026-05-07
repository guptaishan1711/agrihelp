<?php
/* ============================================
   submit_contact.php  —  Contact Form Handler
   ============================================
   Called by: contact.html form (onsubmit)
   Method: POST
   Returns: JSON { success, message }
   
   WHAT IT DOES:
   1. Validates all submitted fields
   2. Saves query to contact_queries table
   3. (Optional) Sends an email notification
   4. Returns success/failure JSON
   ============================================ */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

require_once 'db_connect.php';

// Only allow POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request.']);
    exit;
}

// --- Read & Clean Inputs ---
$name    = trim(filter_input(INPUT_POST, 'name',    FILTER_SANITIZE_STRING));
$phone   = trim(filter_input(INPUT_POST, 'phone',   FILTER_SANITIZE_STRING));
$email   = trim(filter_input(INPUT_POST, 'email',   FILTER_SANITIZE_EMAIL));
$state   = trim(filter_input(INPUT_POST, 'state',   FILTER_SANITIZE_STRING));
$topic   = trim(filter_input(INPUT_POST, 'topic',   FILTER_SANITIZE_STRING));
$message = trim(filter_input(INPUT_POST, 'message', FILTER_SANITIZE_STRING));

// --- Validate Required Fields ---
if (empty($name)) {
    echo json_encode(['success' => false, 'message' => 'Please enter your name.']);
    exit;
}

if (empty($message) || strlen($message) < 10) {
    echo json_encode(['success' => false, 'message' => 'Please write a detailed message (at least 10 characters).']);
    exit;
}

// Validate email format if provided
if ($email && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'message' => 'Please enter a valid email address.']);
    exit;
}

// Validate Indian phone number format if provided
if ($phone && !preg_match('/^[6-9][0-9]{9}$/', $phone)) {
    echo json_encode(['success' => false, 'message' => 'Please enter a valid 10-digit Indian phone number.']);
    exit;
}

// --- Save to Database ---
$sql  = "INSERT INTO contact_queries (name, phone, email, state, topic, message) VALUES (?, ?, ?, ?, ?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param('ssssss', $name, $phone, $email, $state, $topic, $message);

if ($stmt->execute()) {
    $inserted_id = $stmt->insert_id;
    $stmt->close();
    $conn->close();

    /* --- Optional: Send Email Notification ---
       Uncomment and configure if your server supports mail()
       
       $to      = 'admin@kisanmitra.in';
       $subject = "New Query from KisanMitra: $topic";
       $body    = "Name: $name\nPhone: $phone\nMessage:\n$message";
       $headers = "From: noreply@kisanmitra.in";
       mail($to, $subject, $body, $headers);
    */

    echo json_encode([
        'success'   => true,
        'message'   => 'Your query has been submitted! Our expert will contact you within 24 hours.',
        'query_id'  => $inserted_id   // can show this as a reference number
    ]);

} else {
    $stmt->close();
    $conn->close();
    echo json_encode([
        'success' => false,
        'message' => 'Sorry, something went wrong. Please try again or call 1800-180-1551.'
    ]);
}
?>
