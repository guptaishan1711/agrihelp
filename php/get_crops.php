<?php
/* ============================================
   get_crops.php  —  Crop Recommendation API
   ============================================
   Called by: JavaScript fetch() in crop.html
   Method: POST
   Returns: JSON { success, crops[], fertiliser }
   
   HOW IT WORKS:
   1. JavaScript sends form data to this file
   2. We read and validate the inputs
   3. We query crop_data table in MySQL
   4. We return matching crops as JSON
   ============================================ */

// Allow cross-origin requests (needed for local dev)
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

// Include database connection
require_once 'db_connect.php';

// --- STEP 1: Only allow POST requests ---
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request method.']);
    exit;
}

// --- STEP 2: Read and sanitise inputs ---
// filter_input cleans user data automatically
$soil     = filter_input(INPUT_POST, 'soil',        FILTER_SANITIZE_STRING);
$season   = filter_input(INPUT_POST, 'season',      FILTER_SANITIZE_STRING);
$rainfall = filter_input(INPUT_POST, 'rainfall',    FILTER_VALIDATE_INT);
$temp     = filter_input(INPUT_POST, 'temperature', FILTER_VALIDATE_INT);
$state    = filter_input(INPUT_POST, 'state',       FILTER_SANITIZE_STRING);

// --- STEP 3: Validate required fields ---
if (!$soil || !$season || $rainfall === false || $temp === false) {
    echo json_encode(['success' => false, 'message' => 'Please fill in all required fields.']);
    exit;
}

// Validate allowed values (security: prevents unexpected inputs)
$allowed_soils   = ['clay','loamy','sandy','black','red','alluvial'];
$allowed_seasons = ['kharif','rabi','zaid'];

if (!in_array($soil, $allowed_soils) || !in_array($season, $allowed_seasons)) {
    echo json_encode(['success' => false, 'message' => 'Invalid soil or season value.']);
    exit;
}

// --- STEP 4: Query the database ---
// We use prepared statements (? placeholders) to prevent SQL Injection
$sql = "
    SELECT crop_name, npk_n, npk_p, npk_k, duration_days, notes
    FROM   crop_data
    WHERE  soil_type   = ?
    AND    season      = ?
    AND    min_rainfall <= ?
    AND    max_rainfall >= ?
    AND    min_temp    <= ?
    AND    max_temp    >= ?
    ORDER  BY crop_name
";

// 'ssiiiii' means: string, string, int, int, int, int
$stmt = $conn->prepare($sql);
$stmt->bind_param('ssiiii', $soil, $season, $rainfall, $rainfall, $temp, $temp);
$stmt->execute();
$result = $stmt->get_result();

// --- STEP 5: Build response ---
$crops = [];
while ($row = $result->fetch_assoc()) {
    $crops[] = [
        'name'     => $row['crop_name'],
        'npk'      => "N:{$row['npk_n']} P:{$row['npk_p']} K:{$row['npk_k']} kg/ha",
        'duration' => $row['duration_days'] . ' days',
        'notes'    => $row['notes']
    ];
}

$stmt->close();
$conn->close();

// --- STEP 6: Return JSON ---
if (empty($crops)) {
    echo json_encode([
        'success' => false,
        'message' => 'No exact match found. Try adjusting soil type or rainfall values.'
    ]);
} else {
    echo json_encode([
        'success'     => true,
        'crops'       => $crops,
        'count'       => count($crops),
        'fertiliser'  => "For best results, get a Soil Health Card from your nearest KVK (Krishi Vigyan Kendra)."
    ]);
}
?>
