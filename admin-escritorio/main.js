const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

// ==========================================
// Configuracion de API
// ==========================================
// Cambia esta URL si tu servidor XAMPP esta en otra ubicacion
const API_URL = 'http://localhost/api-vuelos';

// Estado de conexion a la API
let usandoAPI = false;

async function verificarAPI() {
    try {
        const response = await fetch(`${API_URL}/vuelos.php`, { signal: AbortSignal.timeout(3000) });
        if (response.ok) {
            usandoAPI = true;
            console.log('Admin: Conectado a la API PHP/MySQL');
            return true;
        }
    } catch (e) {
        console.log('Admin: API no disponible, usando datos locales');
    }
    usandoAPI = false;
    return false;
}

// ==========================================
// Datos locales (fallback)
// ==========================================
const DATA_PATH = path.join(app.getPath('userData'), 'skyvuelos_data.json');

const defaultData = {
    vuelos: [
        { id: 1, origen: "Buenos Aires", destino: "Bariloche", fecha: "2025-07-15", hora_salida: "08:30", hora_llegada: "10:45", aerolinea: "Aerolineas Argentinas", precio: 45000, asientos: 32, duracion: "2h 15m" },
        { id: 2, origen: "Buenos Aires", destino: "Cordoba", fecha: "2025-07-20", hora_salida: "07:00", hora_llegada: "08:20", aerolinea: "Aerolineas Argentinas", precio: 28000, asientos: 45, duracion: "1h 20m" },
        { id: 3, origen: "Buenos Aires", destino: "Mendoza", fecha: "2025-08-01", hora_salida: "09:15", hora_llegada: "11:10", aerolinea: "JetSMART", precio: 35000, asientos: 20, duracion: "1h 55m" },
        { id: 4, origen: "Buenos Aires", destino: "Miami", fecha: "2025-08-10", hora_salida: "22:00", hora_llegada: "06:30", aerolinea: "Aerolineas Argentinas", precio: 180000, asientos: 18, duracion: "8h 30m" },
        { id: 5, origen: "Buenos Aires", destino: "Madrid", fecha: "2025-09-01", hora_salida: "20:00", hora_llegada: "12:00", aerolinea: "Iberia", precio: 230000, asientos: 25, duracion: "12h 00m" }
    ],
    reservas: [
        { id: 1, codigo: "SKY-A1B2C3", vuelo_id: 1, pasajero: "Juan Perez", dni: "12345678", email: "juan@email.com", telefono: "11-2345-6789", clase: "economica", pasajeros: 2, precio_total: 90000, estado: "confirmada", fecha_reserva: "2025-06-01T10:00:00" },
        { id: 2, codigo: "SKY-D4E5F6", vuelo_id: 3, pasajero: "Maria Garcia", dni: "87654321", email: "maria@email.com", telefono: "11-9876-5432", clase: "ejecutiva", pasajeros: 1, precio_total: 52500, estado: "confirmada", fecha_reserva: "2025-06-05T14:30:00" }
    ],
    admin: {
        username: "admin",
        password: "admin123"
    }
};

function loadData() {
    try {
        if (fs.existsSync(DATA_PATH)) {
            const raw = fs.readFileSync(DATA_PATH, 'utf-8');
            return JSON.parse(raw);
        }
    } catch (e) {
        console.error('Error loading data:', e);
    }
    saveData(defaultData);
    return defaultData;
}

function saveData(data) {
    try {
        fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2), 'utf-8');
    } catch (e) {
        console.error('Error saving data:', e);
    }
}

// ==========================================
// Helpers para llamadas a la API
// ==========================================
async function apiGet(endpoint) {
    const response = await fetch(`${API_URL}/${endpoint}`);
    return response.json();
}

async function apiPost(endpoint, data) {
    const response = await fetch(`${API_URL}/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    return response.json();
}

async function apiPut(endpoint, id, data) {
    const response = await fetch(`${API_URL}/${endpoint}?id=${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    return response.json();
}

async function apiDelete(endpoint, id) {
    const response = await fetch(`${API_URL}/${endpoint}?id=${id}`, {
        method: 'DELETE'
    });
    return response.json();
}

let mainWindow;

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        minWidth: 900,
        minHeight: 600,
        title: 'SkyVuelos - Panel Admin',
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        },
        icon: path.join(__dirname, 'icon.png'),
        autoHideMenuBar: true,
        backgroundColor: '#1a1a2e'
    });

    mainWindow.loadFile('index.html');
}

app.whenReady().then(async () => {
    await verificarAPI();
    createWindow();
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

// ==========================================
// IPC Handlers - Con API y fallback local
// ==========================================

// Verificar estado de conexion
ipcMain.handle('get-connection-status', () => {
    return { usandoAPI };
});

// Reconectar a la API
ipcMain.handle('reconnect-api', async () => {
    await verificarAPI();
    return { usandoAPI };
});

// Login
ipcMain.handle('login', async (event, { username, password }) => {
    if (usandoAPI) {
        try {
            const response = await fetch(`${API_URL}/login.php`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            const result = await response.json();
            return result;
        } catch (e) {
            console.error('Error login API, usando local:', e);
        }
    }
    const data = loadData();
    if (username === data.admin.username && password === data.admin.password) {
        return { success: true };
    }
    return { success: false, error: 'Usuario o contrasena incorrectos' };
});

// -- VUELOS --
ipcMain.handle('get-vuelos', async () => {
    if (usandoAPI) {
        try {
            return await apiGet('vuelos.php');
        } catch (e) {
            console.error('Error get-vuelos API:', e);
        }
    }
    const data = loadData();
    return data.vuelos;
});

ipcMain.handle('add-vuelo', async (event, vuelo) => {
    if (usandoAPI) {
        try {
            return await apiPost('vuelos.php', vuelo);
        } catch (e) {
            console.error('Error add-vuelo API:', e);
        }
    }
    const data = loadData();
    vuelo.id = data.vuelos.length > 0 ? Math.max(...data.vuelos.map(v => v.id)) + 1 : 1;
    data.vuelos.push(vuelo);
    saveData(data);
    return { success: true, vuelo };
});

ipcMain.handle('update-vuelo', async (event, vuelo) => {
    if (usandoAPI) {
        try {
            return await apiPut('vuelos.php', vuelo.id, vuelo);
        } catch (e) {
            console.error('Error update-vuelo API:', e);
        }
    }
    const data = loadData();
    const index = data.vuelos.findIndex(v => v.id === vuelo.id);
    if (index !== -1) {
        data.vuelos[index] = vuelo;
        saveData(data);
        return { success: true };
    }
    return { success: false, error: 'Vuelo no encontrado' };
});

ipcMain.handle('delete-vuelo', async (event, id) => {
    if (usandoAPI) {
        try {
            return await apiDelete('vuelos.php', id);
        } catch (e) {
            console.error('Error delete-vuelo API:', e);
        }
    }
    const data = loadData();
    data.vuelos = data.vuelos.filter(v => v.id !== id);
    saveData(data);
    return { success: true };
});

// -- RESERVAS --
ipcMain.handle('get-reservas', async () => {
    if (usandoAPI) {
        try {
            return await apiGet('reservas.php');
        } catch (e) {
            console.error('Error get-reservas API:', e);
        }
    }
    const data = loadData();
    return data.reservas;
});

ipcMain.handle('add-reserva', async (event, reserva) => {
    if (usandoAPI) {
        try {
            return await apiPost('reservas.php', reserva);
        } catch (e) {
            console.error('Error add-reserva API:', e);
        }
    }
    const data = loadData();
    reserva.id = data.reservas.length > 0 ? Math.max(...data.reservas.map(r => r.id)) + 1 : 1;
    reserva.fecha_reserva = new Date().toISOString();
    data.reservas.push(reserva);
    saveData(data);
    return { success: true, reserva };
});

ipcMain.handle('update-reserva', async (event, reserva) => {
    if (usandoAPI) {
        try {
            return await apiPut('reservas.php', reserva.id, reserva);
        } catch (e) {
            console.error('Error update-reserva API:', e);
        }
    }
    const data = loadData();
    const index = data.reservas.findIndex(r => r.id === reserva.id);
    if (index !== -1) {
        data.reservas[index] = reserva;
        saveData(data);
        return { success: true };
    }
    return { success: false, error: 'Reserva no encontrada' };
});

ipcMain.handle('delete-reserva', async (event, id) => {
    if (usandoAPI) {
        try {
            return await apiDelete('reservas.php', id);
        } catch (e) {
            console.error('Error delete-reserva API:', e);
        }
    }
    const data = loadData();
    data.reservas = data.reservas.filter(r => r.id !== id);
    saveData(data);
    return { success: true };
});

// Stats
ipcMain.handle('get-stats', async () => {
    if (usandoAPI) {
        try {
            return await apiGet('stats.php');
        } catch (e) {
            console.error('Error get-stats API:', e);
        }
    }
    const data = loadData();
    const totalVuelos = data.vuelos.length;
    const totalReservas = data.reservas.length;
    const ingresos = data.reservas.reduce((sum, r) => sum + (r.precio_total || 0), 0);
    const totalPasajeros = data.reservas.reduce((sum, r) => sum + (r.pasajeros || 1), 0);
    return { totalVuelos, totalReservas, ingresos, totalPasajeros };
});
