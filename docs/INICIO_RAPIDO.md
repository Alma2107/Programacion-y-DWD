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

## 3. Conectar Pagina Web + App Escritorio (con XAMPP)

Para que **ambas aplicaciones compartan los mismos datos** (vuelos y reservas), necesitas XAMPP.

### Como funciona la conexion:

```
┌─────────────────┐      ┌──────────────┐      ┌────────────────────┐
│  Pagina Web     │      │   API PHP    │      │  App Escritorio    │
│  (Clientes)     │─────>│  (XAMPP)     │<─────│  (Admin)           │
│                 │      │              │      │                    │
│ Buscar vuelos   │      │ vuelos.php   │      │ CRUD vuelos        │
│ Hacer reservas  │      │ reservas.php │      │ CRUD reservas      │
└─────────────────┘      │ login.php    │      │ Dashboard          │
                         │ stats.php    │      └────────────────────┘
                         └──────┬───────┘
                                │
                         ┌──────┴───────┐
                         │    MySQL     │
                         │  skyvuelos   │
                         │              │
                         │ tabla vuelos │
                         │ tabla reservas│
                         └──────────────┘
```

### Pasos para conectarlas:

1. **Instalar XAMPP** - Descarga desde [apachefriends.org](https://www.apachefriends.org/)
2. **Iniciar Apache y MySQL** en el panel de XAMPP
3. **Crear la base de datos:**
   - Abrir `http://localhost/phpmyadmin`
   - Crear base de datos `skyvuelos`
   - Importar el archivo `database/skyvuelos.sql`
4. **Copiar la API:**
   - Copiar la carpeta `api-php/` a `C:\xampp\htdocs\api-vuelos\`
5. **Listo!** Ambas apps se conectan automaticamente

### Verificar la conexion:
- **Pagina Web:** En la esquina inferior derecha aparece un indicador:
  - **Naranja** "Modo Local" = sin base de datos (datos locales)
  - **Verde** "Conectado a Base de Datos" = usando MySQL
- **App Escritorio:** En el header aparece:
  - **Naranja** "Modo Local" = sin base de datos (datos locales)
  - **Verde** "Conectado a MySQL" = usando la base de datos

### Sin XAMPP (funciona igual):
Si no tenes XAMPP, ambas apps funcionan de forma independiente:
- La pagina web usa datos locales del navegador (localStorage)
- La app de escritorio usa un archivo JSON local

Para instrucciones detalladas de XAMPP, lee: `docs/INSTRUCCIONES_XAMPP.md`

---

## Resumen de Tiempos

| Tarea | Tiempo estimado |
|-------|----------------|
| Web (solo abrir) | 1 minuto |
| App Escritorio | 10 minutos |
| Conectar con XAMPP | 30 minutos |
