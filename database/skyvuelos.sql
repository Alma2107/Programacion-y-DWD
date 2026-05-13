-- ==========================================
-- SkyVuelos - Base de Datos MySQL
-- Ejecutar en phpMyAdmin o terminal MySQL
-- ==========================================

CREATE DATABASE IF NOT EXISTS skyvuelos
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE skyvuelos;

-- ==========================================
-- Tabla: vuelos
-- ==========================================
CREATE TABLE IF NOT EXISTS vuelos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    origen VARCHAR(100) NOT NULL,
    destino VARCHAR(100) NOT NULL,
    fecha DATE NOT NULL,
    hora_salida TIME NOT NULL,
    hora_llegada TIME NOT NULL,
    aerolinea VARCHAR(100) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    asientos INT NOT NULL DEFAULT 50,
    duracion VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ==========================================
-- Tabla: reservas
-- ==========================================
CREATE TABLE IF NOT EXISTS reservas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(20) NOT NULL UNIQUE,
    vuelo_id INT NOT NULL,
    pasajero VARCHAR(200) NOT NULL,
    dni VARCHAR(20) NOT NULL,
    email VARCHAR(200) NOT NULL,
    telefono VARCHAR(30),
    clase ENUM('economica', 'ejecutiva', 'primera') DEFAULT 'economica',
    pasajeros INT NOT NULL DEFAULT 1,
    precio_total DECIMAL(10,2) NOT NULL,
    estado ENUM('confirmada', 'pendiente', 'cancelada') DEFAULT 'confirmada',
    fecha_reserva TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (vuelo_id) REFERENCES vuelos(id) ON DELETE CASCADE
);

-- ==========================================
-- Tabla: administradores
-- ==========================================
CREATE TABLE IF NOT EXISTS administradores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    nombre VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- Datos de ejemplo
-- ==========================================

-- Vuelos
INSERT INTO vuelos (origen, destino, fecha, hora_salida, hora_llegada, aerolinea, precio, asientos, duracion) VALUES
('Buenos Aires', 'Bariloche', '2025-07-15', '08:30:00', '10:45:00', 'Aerolineas Argentinas', 45000.00, 32, '2h 15m'),
('Buenos Aires', 'Bariloche', '2025-07-15', '14:00:00', '16:20:00', 'FlyBondi', 38000.00, 15, '2h 20m'),
('Buenos Aires', 'Cordoba', '2025-07-20', '07:00:00', '08:20:00', 'Aerolineas Argentinas', 28000.00, 45, '1h 20m'),
('Buenos Aires', 'Mendoza', '2025-08-01', '09:15:00', '11:10:00', 'JetSMART', 35000.00, 20, '1h 55m'),
('Buenos Aires', 'Miami', '2025-08-10', '22:00:00', '06:30:00', 'Aerolineas Argentinas', 180000.00, 18, '8h 30m'),
('Buenos Aires', 'Madrid', '2025-09-01', '20:00:00', '12:00:00', 'Iberia', 230000.00, 25, '12h 00m'),
('Buenos Aires', 'Roma', '2025-09-05', '21:30:00', '14:00:00', 'Alitalia', 250000.00, 10, '13h 30m'),
('Buenos Aires', 'Cancun', '2025-08-20', '06:00:00', '14:30:00', 'LATAM', 195000.00, 8, '8h 30m'),
('Buenos Aires', 'Salta', '2025-08-15', '11:00:00', '13:30:00', 'LATAM', 40000.00, 28, '2h 30m'),
('Buenos Aires', 'Rosario', '2025-07-28', '08:00:00', '08:50:00', 'FlyBondi', 18000.00, 60, '0h 50m');

-- Admin (password: admin123)
INSERT INTO administradores (username, password, nombre) VALUES
('admin', 'admin123', 'Administrador');

-- Reservas de ejemplo
INSERT INTO reservas (codigo, vuelo_id, pasajero, dni, email, telefono, clase, pasajeros, precio_total, estado) VALUES
('SKY-A1B2C3', 1, 'Juan Perez', '12345678', 'juan@email.com', '11-2345-6789', 'economica', 2, 90000.00, 'confirmada'),
('SKY-D4E5F6', 4, 'Maria Garcia', '87654321', 'maria@email.com', '11-9876-5432', 'ejecutiva', 1, 52500.00, 'confirmada'),
('SKY-G7H8I9', 5, 'Carlos Lopez', '11223344', 'carlos@email.com', '11-1122-3344', 'economica', 1, 180000.00, 'pendiente');
