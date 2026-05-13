<?php
/* ==========================================
   SkyVuelos - API de Estadisticas
   GET /stats.php
   ========================================== */

require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['error' => 'Solo se acepta GET']);
    exit;
}

$totalVuelos = $pdo->query('SELECT COUNT(*) FROM vuelos')->fetchColumn();
$totalReservas = $pdo->query('SELECT COUNT(*) FROM reservas')->fetchColumn();
$ingresos = $pdo->query('SELECT COALESCE(SUM(precio_total), 0) FROM reservas WHERE estado = "confirmada"')->fetchColumn();
$totalPasajeros = $pdo->query('SELECT COALESCE(SUM(pasajeros), 0) FROM reservas WHERE estado = "confirmada"')->fetchColumn();

echo json_encode([
    'totalVuelos' => (int) $totalVuelos,
    'totalReservas' => (int) $totalReservas,
    'ingresos' => (float) $ingresos,
    'totalPasajeros' => (int) $totalPasajeros
]);
