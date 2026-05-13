# SkyVuelos - Sistema de Reserva de Vuelos

**Integrantes:** Alma Carena y Thiago Lopez - 6to 3ra

## Descripcion

Sistema completo de reserva de vuelos con dos componentes principales:

- **Pagina Web (Clientes):** Interfaz publica donde los clientes buscan y reservan vuelos
- **Aplicacion de Escritorio (Admin):** Panel de administracion con Electron para gestionar vuelos y reservas

## Estructura del Proyecto

```
Programacion-y-DWD/
├── web-cliente/          # Pagina web para clientes
│   ├── index.html        # Pagina principal
│   ├── css/styles.css    # Estilos
│   └── js/app.js         # Logica de busqueda y reservas
│
├── admin-escritorio/     # App de escritorio (Electron)
│   ├── package.json      # Dependencias
│   ├── main.js           # Proceso principal Electron
│   ├── index.html        # Interfaz admin
│   ├── styles.css        # Estilos admin
│   └── renderer.js       # Logica del panel admin
│
├── api-php/              # API REST (para XAMPP)
│   ├── config.php        # Configuracion DB
│   ├── vuelos.php        # CRUD vuelos
│   ├── reservas.php      # CRUD reservas
│   ├── login.php         # Autenticacion admin
│   └── stats.php         # Estadisticas
│
├── database/
│   └── skyvuelos.sql     # Script SQL para crear la BD
│
└── docs/                 # Documentacion
    ├── INICIO_RAPIDO.md
    ├── APLICACION_ESCRITORIO_ADMIN.md
    └── INSTRUCCIONES_XAMPP.md
```

## Inicio Rapido

### Pagina Web (Clientes)
La pagina web funciona directamente abriendo `web-cliente/index.html` en el navegador.
No necesita servidor ni instalacion.

### Aplicacion de Escritorio (Admin)
```bash
cd admin-escritorio
npm install
npm start
```
**Login:** usuario `admin` / contrasena `admin123`

### Base de Datos (Opcional)
Consulta `docs/INSTRUCCIONES_XAMPP.md` para conectar ambas aplicaciones a MySQL.

## Tecnologias

| Componente | Tecnologia |
|------------|------------|
| Web Cliente | HTML5, CSS3, JavaScript |
| Admin Escritorio | Electron, Node.js |
| API Backend | PHP 7+ |
| Base de Datos | MySQL (XAMPP) |

## Funcionalidades

### Pagina Web (Clientes)
- Busqueda de vuelos por origen, destino, fecha
- Reserva con datos del pasajero
- Seleccion de clase (economica, ejecutiva, primera)
- Confirmacion con codigo de ticket
- Destinos populares
- Formulario de contacto
- Diseño responsive

### Panel Admin (Escritorio)
- Login seguro
- Dashboard con estadisticas
- CRUD completo de vuelos
- CRUD completo de reservas
- Datos persistentes en JSON local
