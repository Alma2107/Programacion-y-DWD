<?php
/* ==========================================
   SkyVuelos - API de Login (Admin)
   POST /login.php
   Body: { "username": "admin", "password": "admin123" }
   ========================================== */

require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Solo se acepta POST']);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);

if (empty($data['username']) || empty($data['password'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Usuario y contrasena requeridos']);
    exit;
}

$stmt = $pdo->prepare('SELECT * FROM administradores WHERE username = ? AND password = ?');
$stmt->execute([$data['username'], $data['password']]);
$admin = $stmt->fetch();

if ($admin) {
    echo json_encode([
        'success' => true,
        'message' => 'Login exitoso',
        'admin' => [
            'id' => $admin['id'],
            'username' => $admin['username'],
            'nombre' => $admin['nombre']
        ]
    ]);
} else {
    http_response_code(401);
    echo json_encode([
        'success' => false,
        'error' => 'Usuario o contrasena incorrectos'
    ]);
}
