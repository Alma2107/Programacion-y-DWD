const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

// Path to the JSON data file
const DATA_PATH = path.join(app.getPath('userData'), 'skyvuelos_data.json');

// Default data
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
    // Save default data and return it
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

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

// ==========================================
// IPC Handlers
// ==========================================

// Login
ipcMain.handle('login', (event, { username, password }) => {
    const data = loadData();
    if (username === data.admin.username && password === data.admin.password) {
        return { success: true };
    }
    return { success: false, error: 'Usuario o contrasena incorrectos' };
});

// -- VUELOS --
ipcMain.handle('get-vuelos', () => {
    const data = loadData();
    return data.vuelos;
});

ipcMain.handle('add-vuelo', (event, vuelo) => {
    const data = loadData();
    vuelo.id = data.vuelos.length > 0 ? Math.max(...data.vuelos.map(v => v.id)) + 1 : 1;
    data.vuelos.push(vuelo);
    saveData(data);
    return { success: true, vuelo };
});

ipcMain.handle('update-vuelo', (event, vuelo) => {
    const data = loadData();
    const index = data.vuelos.findIndex(v => v.id === vuelo.id);
    if (index !== -1) {
        data.vuelos[index] = vuelo;
        saveData(data);
        return { success: true };
    }
    return { success: false, error: 'Vuelo no encontrado' };
});

ipcMain.handle('delete-vuelo', (event, id) => {
    const data = loadData();
    data.vuelos = data.vuelos.filter(v => v.id !== id);
    saveData(data);
    return { success: true };
});

// -- RESERVAS --
ipcMain.handle('get-reservas', () => {
    const data = loadData();
    return data.reservas;
});

ipcMain.handle('add-reserva', (event, reserva) => {
    const data = loadData();
    reserva.id = data.reservas.length > 0 ? Math.max(...data.reservas.map(r => r.id)) + 1 : 1;
    reserva.fecha_reserva = new Date().toISOString();
    data.reservas.push(reserva);
    saveData(data);
    return { success: true, reserva };
});

ipcMain.handle('update-reserva', (event, reserva) => {
    const data = loadData();
    const index = data.reservas.findIndex(r => r.id === reserva.id);
    if (index !== -1) {
        data.reservas[index] = reserva;
        saveData(data);
        return { success: true };
    }
    return { success: false, error: 'Reserva no encontrada' };
});

ipcMain.handle('delete-reserva', (event, id) => {
    const data = loadData();
    data.reservas = data.reservas.filter(r => r.id !== id);
    saveData(data);
    return { success: true };
});

// Stats
ipcMain.handle('get-stats', () => {
    const data = loadData();
    const totalVuelos = data.vuelos.length;
    const totalReservas = data.reservas.length;
    const ingresos = data.reservas.reduce((sum, r) => sum + (r.precio_total || 0), 0);
    const totalPasajeros = data.reservas.reduce((sum, r) => sum + (r.pasajeros || 1), 0);
    return { totalVuelos, totalReservas, ingresos, totalPasajeros };
});
