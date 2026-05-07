<?php
/* ============================================
   get_prices.php  —  Market Prices API
   ============================================
   Called by: JavaScript fetch()
   Method: GET  ?state=Punjab  (optional)
   Returns: JSON array of today's mandi prices
   ============================================ */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

require_once 'db_connect.php';

// Optional: filter by state
$state = filter_input(INPUT_GET, 'state', FILTER_SANITIZE_STRING);

if ($state) {
    // Filter prices for a specific state
    $sql  = "SELECT crop_name, state, mandi, price_min, price_max, price_modal, recorded_on
             FROM market_prices
             WHERE state = ? AND recorded_on = CURDATE()
             ORDER BY crop_name";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param('s', $state);
} else {
    // Return all of today's prices
    $sql  = "SELECT crop_name, state, mandi, price_min, price_max, price_modal, recorded_on
             FROM market_prices
             WHERE recorded_on = CURDATE()
             ORDER BY state, crop_name";
    $stmt = $conn->prepare($sql);
}

$stmt->execute();
$result = $stmt->get_result();

$prices = [];
while ($row = $result->fetch_assoc()) {
    $prices[] = $row;
}

$stmt->close();
$conn->close();

echo json_encode([
    'success' => true,
    'date'    => date('d M Y'),
    'prices'  => $prices,
    'note'    => 'Prices in ₹ per quintal. Source: Agmarknet / local mandis.'
]);
?>
