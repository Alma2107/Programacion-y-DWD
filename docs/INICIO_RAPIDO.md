# Guia de Inicio Rapido

## 1. Pagina Web para Clientes

La pagina web **ya funciona** sin necesidad de instalar nada.

### Pasos:
1. Abre el archivo `web-cliente/index.html` en tu navegador
2. Listo! Los clientes pueden buscar y reservar vuelos

### Funciones disponibles:
- Buscar vuelos por origen, destino y fecha
- Ver destinos populares
- Reservar vuelos con datos del pasajero
- Recibir codigo de confirmacion
- Contacto

---

## 2. Aplicacion de Escritorio para Admin

### Requisitos:
- [Node.js](https://nodejs.org/) (version 18 o superior)
- npm (viene incluido con Node.js)

### Pasos:
```bash
# 1. Navegar a la carpeta de la app admin
cd admin-escritorio

# 2. Instalar dependencias
npm install

# 3. Iniciar la aplicacion
npm start
```

### Credenciales de acceso:
- **Usuario:** `admin`
- **Contrasena:** `admin123`

### Que podes hacer:
- Ver dashboard con estadisticas
- Crear, editar y eliminar vuelos
- Crear, editar y eliminar reservas
- Ver reservas recientes

---

## 3. Base de Datos con XAMPP (Opcional)

Si queres conectar todo a una base de datos real, lee el archivo:
`docs/INSTRUCCIONES_XAMPP.md`

---

## Resumen de Tiempos

| Tarea | Tiempo estimado |
|-------|----------------|
| Web (solo abrir) | 1 minuto |
| App Escritorio | 10 minutos |
| Base de datos XAMPP | 30 minutos |
