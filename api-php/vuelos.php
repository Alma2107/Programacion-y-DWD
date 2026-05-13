<?php
/* ==========================================
   SkyVuelos - API de Vuelos
   GET    /vuelos.php         → listar todos
   GET    /vuelos.php?id=1    → obtener uno
   POST   /vuelos.php         → crear vuelo
   PUT    /vuelos.php?id=1    → actualizar vuelo
   DELETE /vuelos.php?id=1    → eliminar vuelo
   ========================================== */

require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];
$id = isset($_GET['id']) ? intval($_GET['id']) : null;

switch ($method) {
    case 'GET':
        if ($id) {
            // Obtener un vuelo
            $stmt = $pdo->prepare('SELECT * FROM vuelos WHERE id = ?');
            $stmt->execute([$id]);
            $vuelo = $stmt->fetch();

            if ($vuelo) {
                echo json_encode($vuelo);
            } else {
                http_response_code(404);
                echo json_encode(['error' => 'Vuelo no encontrado']);
            }
        } else {
            // Listar vuelos con filtros opcionales
            $where = [];
            $params = [];

            if (!empty($_GET['origen'])) {
                $where[] = 'origen = ?';
                $params[] = $_GET['origen'];
            }
            if (!empty($_GET['destino'])) {
                $where[] = 'destino = ?';
                $params[] = $_GET['destino'];
            }
            if (!empty($_GET['fecha'])) {
                $where[] = 'fecha = ?';
                $params[] = $_GET['fecha'];
            }

            $sql = 'SELECT * FROM vuelos';
            if (count($where) > 0) {
                $sql .= ' WHERE ' . implode(' AND ', $where);
            }
            $sql .= ' ORDER BY fecha, hora_salida';

            $stmt = $pdo->prepare($sql);
            $stmt->execute($params);
            $vuelos = $stmt->fetchAll();

            echo json_encode($vuelos);
        }
        break;

    case 'POST':
        $data = json_decode(file_get_contents('php://input'), true);

        $stmt = $pdo->prepare('INSERT INTO vuelos (origen, destino, fecha, hora_salida, hora_llegada, aerolinea, precio, asientos, duracion) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
        $stmt->execute([
            $data['origen'],
            $data['destino'],
            $data['fecha'],
            $data['hora_salida'],
            $data['hora_llegada'],
            $data['aerolinea'],
            $data['precio'],
            $data['asientos'],
            $data['duracion']
        ]);

        $newId = $pdo->lastInsertId();
        http_response_code(201);
        echo json_encode(['success' => true, 'id' => $newId, 'message' => 'Vuelo creado']);
        break;

    case 'PUT':
        if (!$id) {
            http_response_code(400);
            echo json_encode(['error' => 'ID requerido']);
            break;
        }

        $data = json_decode(file_get_contents('php://input'), true);

        $stmt = $pdo->prepare('UPDATE vuelos SET origen=?, destino=?, fecha=?, hora_salida=?, hora_llegada=?, aerolinea=?, precio=?, asientos=?, duracion=? WHERE id=?');
        $stmt->execute([
            $data['origen'],
            $data['destino'],
            $data['fecha'],
            $data['hora_salida'],
            $data['hora_llegada'],
            $data['aerolinea'],
            $data['precio'],
            $data['asientos'],
            $data['duracion'],
            $id
        ]);

        echo json_encode(['success' => true, 'message' => 'Vuelo actualizado']);
        break;

    case 'DELETE':
        if (!$id) {
            http_response_code(400);
            echo json_encode(['error' => 'ID requerido']);
            break;
        }

        $stmt = $pdo->prepare('DELETE FROM vuelos WHERE id = ?');
        $stmt->execute([$id]);

        echo json_encode(['success' => true, 'message' => 'Vuelo eliminado']);
        break;

    default:
        http_response_code(405);
        echo json_encode(['error' => 'Metodo no permitido']);
        break;
}
