<?php
/* ==========================================
   SkyVuelos - API de Reservas
   GET    /reservas.php         → listar todas
   GET    /reservas.php?id=1    → obtener una
   POST   /reservas.php         → crear reserva
   PUT    /reservas.php?id=1    → actualizar reserva
   DELETE /reservas.php?id=1    → eliminar reserva
   ========================================== */

require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];
$id = isset($_GET['id']) ? intval($_GET['id']) : null;

switch ($method) {
    case 'GET':
        if ($id) {
            $stmt = $pdo->prepare('
                SELECT r.*, v.origen, v.destino, v.fecha AS vuelo_fecha,
                       v.hora_salida, v.aerolinea
                FROM reservas r
                LEFT JOIN vuelos v ON r.vuelo_id = v.id
                WHERE r.id = ?
            ');
            $stmt->execute([$id]);
            $reserva = $stmt->fetch();

            if ($reserva) {
                echo json_encode($reserva);
            } else {
                http_response_code(404);
                echo json_encode(['error' => 'Reserva no encontrada']);
            }
        } else {
            $stmt = $pdo->query('
                SELECT r.*, v.origen, v.destino, v.fecha AS vuelo_fecha,
                       v.hora_salida, v.aerolinea
                FROM reservas r
                LEFT JOIN vuelos v ON r.vuelo_id = v.id
                ORDER BY r.fecha_reserva DESC
            ');
            $reservas = $stmt->fetchAll();

            echo json_encode($reservas);
        }
        break;

    case 'POST':
        $data = json_decode(file_get_contents('php://input'), true);

        // Generate reservation code if not provided
        if (empty($data['codigo'])) {
            $data['codigo'] = 'SKY-' . strtoupper(substr(md5(uniqid()), 0, 6));
        }

        $stmt = $pdo->prepare('INSERT INTO reservas (codigo, vuelo_id, pasajero, dni, email, telefono, clase, pasajeros, precio_total, estado) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
        $stmt->execute([
            $data['codigo'],
            $data['vuelo_id'],
            $data['pasajero'],
            $data['dni'],
            $data['email'],
            $data['telefono'] ?? '',
            $data['clase'] ?? 'economica',
            $data['pasajeros'] ?? 1,
            $data['precio_total'],
            $data['estado'] ?? 'confirmada'
        ]);

        // Update available seats
        $pdo->prepare('UPDATE vuelos SET asientos = asientos - ? WHERE id = ?')
            ->execute([$data['pasajeros'] ?? 1, $data['vuelo_id']]);

        $newId = $pdo->lastInsertId();
        http_response_code(201);
        echo json_encode([
            'success' => true,
            'id' => $newId,
            'codigo' => $data['codigo'],
            'message' => 'Reserva creada'
        ]);
        break;

    case 'PUT':
        if (!$id) {
            http_response_code(400);
            echo json_encode(['error' => 'ID requerido']);
            break;
        }

        $data = json_decode(file_get_contents('php://input'), true);

        $stmt = $pdo->prepare('UPDATE reservas SET pasajero=?, dni=?, email=?, telefono=?, clase=?, pasajeros=?, precio_total=?, estado=? WHERE id=?');
        $stmt->execute([
            $data['pasajero'],
            $data['dni'],
            $data['email'],
            $data['telefono'] ?? '',
            $data['clase'] ?? 'economica',
            $data['pasajeros'] ?? 1,
            $data['precio_total'],
            $data['estado'] ?? 'confirmada',
            $id
        ]);

        echo json_encode(['success' => true, 'message' => 'Reserva actualizada']);
        break;

    case 'DELETE':
        if (!$id) {
            http_response_code(400);
            echo json_encode(['error' => 'ID requerido']);
            break;
        }

        $stmt = $pdo->prepare('DELETE FROM reservas WHERE id = ?');
        $stmt->execute([$id]);

        echo json_encode(['success' => true, 'message' => 'Reserva eliminada']);
        break;

    default:
        http_response_code(405);
        echo json_encode(['error' => 'Metodo no permitido']);
        break;
}
