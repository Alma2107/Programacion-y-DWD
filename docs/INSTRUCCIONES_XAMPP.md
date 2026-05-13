# Instrucciones XAMPP - Base de Datos MySQL

## Descripcion
Guia para conectar la pagina web y la app de escritorio a una base de datos MySQL usando XAMPP.

## Paso 1: Instalar XAMPP
1. Descarga XAMPP desde: https://www.apachefriends.org/
2. Instala con las opciones por defecto
3. Abre el **XAMPP Control Panel**
4. Inicia **Apache** y **MySQL** (boton "Start")

## Paso 2: Crear la Base de Datos
1. Abre tu navegador en: http://localhost/phpmyadmin
2. Click en **"Nueva"** (panel izquierdo)
3. Nombre de la BD: `skyvuelos`
4. Cotejamiento: `utf8mb4_unicode_ci`
5. Click en **"Crear"**

## Paso 3: Importar las Tablas
1. En phpMyAdmin, selecciona la BD `skyvuelos`
2. Click en la pestana **"Importar"**
3. Click en **"Seleccionar archivo"**
4. Busca y selecciona: `database/skyvuelos.sql`
5. Click en **"Importar"**

Se crearan 3 tablas:
- `vuelos` - Todos los vuelos
- `reservas` - Todas las reservas
- `administradores` - Login del admin

## Paso 4: Configurar la API PHP
1. Copia la carpeta `api-php/` dentro de `C:\xampp\htdocs\`
   (o la carpeta htdocs de tu instalacion de XAMPP)

```
C:\xampp\htdocs\
└── api-php/
    ├── config.php
    ├── vuelos.php
    ├── reservas.php
    ├── login.php
    └── stats.php
```

2. La API quedara disponible en:
   - `http://localhost/api-php/vuelos.php`
   - `http://localhost/api-php/reservas.php`
   - `http://localhost/api-php/login.php`
   - `http://localhost/api-php/stats.php`

## Paso 5: Probar la API

### Listar vuelos:
```
GET http://localhost/api-php/vuelos.php
```

### Buscar vuelos con filtros:
```
GET http://localhost/api-php/vuelos.php?origen=Buenos%20Aires&destino=Bariloche
```

### Crear un vuelo:
```
POST http://localhost/api-php/vuelos.php
Content-Type: application/json

{
    "origen": "Buenos Aires",
    "destino": "Ushuaia",
    "fecha": "2025-08-01",
    "hora_salida": "10:00",
    "hora_llegada": "13:30",
    "aerolinea": "Aerolineas Argentinas",
    "precio": 65000,
    "asientos": 40,
    "duracion": "3h 30m"
}
```

### Login admin:
```
POST http://localhost/api-php/login.php
Content-Type: application/json

{
    "username": "admin",
    "password": "admin123"
}
```

## Paso 6: Conectar la Web a la API (Opcional)

Para que la pagina web use la base de datos en vez de datos locales,
modifica `web-cliente/js/app.js` y reemplaza la variable `vuelosDB`
con una llamada `fetch` a la API:

```javascript
// En lugar de la variable vuelosDB, usar:
async function cargarVuelos() {
    const response = await fetch('http://localhost/api-php/vuelos.php');
    const vuelos = await response.json();
    return vuelos;
}
```

## Resolucion de Problemas

### "Error de conexion"
- Verifica que Apache y MySQL estan corriendo en XAMPP
- Verifica que la BD `skyvuelos` existe

### "Access denied"
- Revisa `api-php/config.php`
- Por defecto XAMPP usa usuario `root` sin contrasena

### "404 Not Found"
- Verifica que los archivos PHP estan en `htdocs/api-php/`
- Revisa que Apache esta corriendo

### Puerto 80 ocupado
- Cambia el puerto de Apache en XAMPP (Config > httpd.conf)
- Busca `Listen 80` y cambialo a `Listen 8080`
- Luego accede con: `http://localhost:8080/api-php/...`
