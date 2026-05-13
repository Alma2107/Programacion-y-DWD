# Aplicacion de Escritorio - Panel Admin

## Descripcion
Aplicacion de escritorio construida con **Electron** para administrar vuelos y reservas.
Solo los administradores tienen acceso.

## Requisitos Previos
- [Node.js](https://nodejs.org/) version 18 o superior
- npm (incluido con Node.js)

## Instalacion

### Opcion A: Desde el repositorio
```bash
cd admin-escritorio
npm install
npm start
```

### Opcion B: Carpeta separada
Si queres tener la app en una carpeta aparte:

```bash
# 1. Crea una carpeta en tu PC
mkdir C:\admin-vuelos
cd C:\admin-vuelos

# 2. Copia los 5 archivos de admin-escritorio/ a esa carpeta:
#    - package.json
#    - main.js
#    - index.html
#    - styles.css
#    - renderer.js

# 3. Instala y ejecuta
npm install
npm start
```

## Credenciales
- **Usuario:** `admin`
- **Contrasena:** `admin123`

## Archivos de la Aplicacion

| Archivo | Descripcion |
|---------|-------------|
| `package.json` | Configuracion del proyecto y dependencias |
| `main.js` | Proceso principal de Electron (backend) |
| `index.html` | Interfaz visual del panel admin |
| `styles.css` | Estilos y diseño visual |
| `renderer.js` | Logica de la interfaz (frontend) |

## Funcionalidades

### Dashboard
- Total de vuelos registrados
- Total de reservas
- Ingresos totales
- Cantidad de pasajeros
- Tabla de reservas recientes

### Gestion de Vuelos (CRUD)
- **Crear:** Agregar nuevos vuelos con todos los datos
- **Leer:** Ver lista completa de vuelos
- **Actualizar:** Editar cualquier dato del vuelo
- **Eliminar:** Borrar vuelos

### Gestion de Reservas (CRUD)
- **Crear:** Nueva reserva manual
- **Leer:** Ver todas las reservas con detalles
- **Actualizar:** Cambiar estado, datos del pasajero, etc.
- **Eliminar:** Cancelar/borrar reservas

## Almacenamiento de Datos
Los datos se guardan en un archivo JSON local en:
- **Windows:** `%APPDATA%/skyvuelos-admin/skyvuelos_data.json`
- **macOS:** `~/Library/Application Support/skyvuelos-admin/skyvuelos_data.json`
- **Linux:** `~/.config/skyvuelos-admin/skyvuelos_data.json`

## Capturas de Pantalla

### Login
Pantalla de inicio con usuario y contrasena.

### Dashboard
Vista principal con 4 tarjetas de estadisticas y tabla de reservas recientes.

### Vuelos
Tabla con todos los vuelos, botones para editar y eliminar, boton para agregar nuevo.

### Reservas
Tabla con todas las reservas, estados con colores (confirmada/pendiente/cancelada).
