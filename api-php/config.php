<?php
/* ==========================================
   SkyVuelos - Configuracion de Base de Datos
   ==========================================
   Ajusta estos valores segun tu configuracion de XAMPP
*/

$DB_HOST = 'localhost';
$DB_NAME = 'skyvuelos';
$DB_USER = 'root';
$DB_PASS = '';  // Por defecto XAMPP no tiene password

try {
    $pdo = new PDO(
        "mysql:host=$DB_HOST;dbname=$DB_NAME;charset=utf8mb4",
        $DB_USER,
        $DB_PASS,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false
        ]
    );
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Error de conexion: ' . $e->getMessage()]);
    exit;
}

// Headers CORS para permitir peticiones desde la web
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}
