/* ==========================================
   SkyVuelos Admin - Renderer Process
   ========================================== */

const { ipcRenderer } = require('electron');

// ==========================================
// Connection Status
// ==========================================
async function updateConnectionStatus() {
    const result = await ipcRenderer.invoke('get-connection-status');
    const dot = document.getElementById('statusDot');
    const text = document.getElementById('statusText');
    if (result.usandoAPI) {
        dot.style.background = '#00c9a7';
        text.textContent = 'Conectado a MySQL';
    } else {
        dot.style.background = '#ff6b35';
        text.textContent = 'Modo Local';
    }
}

// ==========================================
// Login
// ==========================================
const loginForm = document.getElementById('loginForm');
const loginScreen = document.getElementById('loginScreen');
const adminPanel = document.getElementById('adminPanel');
const loginError = document.getElementById('loginError');
const loginErrorMsg = document.getElementById('loginErrorMsg');

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('loginUser').value;
    const password = document.getElementById('loginPass').value;

    const result = await ipcRenderer.invoke('login', { username, password });

    if (result.success) {
        loginScreen.style.display = 'none';
        adminPanel.style.display = 'flex';
        updateConnectionStatus();
        loadDashboard();
    } else {
        loginError.style.display = 'block';
        loginErrorMsg.textContent = result.error;
    }
});

// Logout
document.getElementById('btnLogout').addEventListener('click', () => {
    adminPanel.style.display = 'none';
    loginScreen.style.display = 'flex';
    document.getElementById('loginUser').value = '';
    document.getElementById('loginPass').value = '';
    loginError.style.display = 'none';
});

// ==========================================
// Navigation
// ==========================================
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('.content-section');
const pageTitle = document.getElementById('pageTitle');

const sectionNames = {
    dashboard: 'Dashboard',
    vuelos: 'Gestion de Vuelos',
    reservas: 'Gestion de Reservas'
};

navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const section = item.dataset.section;

        navItems.forEach(n => n.classList.remove('active'));
        item.classList.add('active');

        sections.forEach(s => s.classList.remove('active'));
        document.getElementById(section + 'Section').classList.add('active');

        pageTitle.textContent = sectionNames[section] || 'Dashboard';

        if (section === 'dashboard') loadDashboard();
        if (section === 'vuelos') loadVuelos();
        if (section === 'reservas') loadReservas();
    });
});

// ==========================================
// Dashboard
// ==========================================
async function loadDashboard() {
    const stats = await ipcRenderer.invoke('get-stats');
    document.getElementById('statVuelos').textContent = stats.totalVuelos;
    document.getElementById('statReservas').textContent = stats.totalReservas;
    document.getElementById('statIngresos').textContent = '$' + stats.ingresos.toLocaleString('es-AR');
    document.getElementById('statPasajeros').textContent = stats.totalPasajeros;

    // Load recent reservations
    const reservas = await ipcRenderer.invoke('get-reservas');
    const vuelos = await ipcRenderer.invoke('get-vuelos');
    const recent = reservas.slice(-5).reverse();

    const tbody = document.getElementById('recentReservas');
    tbody.innerHTML = '';

    recent.forEach(r => {
        const vuelo = vuelos.find(v => v.id === r.vuelo_id);
        const ruta = vuelo ? `${vuelo.origen} → ${vuelo.destino}` : 'N/A';
        const badgeClass = r.estado === 'confirmada' ? 'badge-confirmed' :
                          r.estado === 'pendiente' ? 'badge-pending' : 'badge-cancelled';

        tbody.innerHTML += `
            <tr>
                <td><strong>${r.codigo}</strong></td>
                <td>${r.pasajero}</td>
                <td>${ruta}</td>
                <td><span class="badge ${badgeClass}">${r.estado}</span></td>
                <td><strong>$${(r.precio_total || 0).toLocaleString('es-AR')}</strong></td>
            </tr>
        `;
    });

    if (recent.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:#999;padding:30px;">No hay reservas aun</td></tr>';
    }
}

// ==========================================
// VUELOS CRUD
// ==========================================
async function loadVuelos() {
    const vuelos = await ipcRenderer.invoke('get-vuelos');
    const tbody = document.getElementById('vuelosTable');
    tbody.innerHTML = '';

    vuelos.forEach(v => {
        tbody.innerHTML += `
            <tr>
                <td>${v.id}</td>
                <td>${v.origen}</td>
                <td>${v.destino}</td>
                <td>${v.fecha}</td>
                <td>${v.hora_salida} - ${v.hora_llegada}</td>
                <td>${v.aerolinea}</td>
                <td>$${v.precio.toLocaleString('es-AR')}</td>
                <td>${v.asientos}</td>
                <td>
                    <button class="btn-edit" onclick="editVuelo(${v.id})"><i class="fas fa-edit"></i></button>
                    <button class="btn-delete" onclick="deleteVuelo(${v.id})"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `;
    });

    if (vuelos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;color:#999;padding:30px;">No hay vuelos registrados</td></tr>';
    }
}

// Add Vuelo
document.getElementById('btnAddVuelo').addEventListener('click', () => {
    document.getElementById('vueloModalTitle').innerHTML = '<i class="fas fa-plane"></i> Nuevo Vuelo';
    document.getElementById('vueloForm').reset();
    document.getElementById('vueloId').value = '';
    document.getElementById('vueloModal').classList.add('active');
});

function closeVueloModal() {
    document.getElementById('vueloModal').classList.remove('active');
}

// Edit Vuelo
async function editVuelo(id) {
    const vuelos = await ipcRenderer.invoke('get-vuelos');
    const vuelo = vuelos.find(v => v.id === id);
    if (!vuelo) return;

    document.getElementById('vueloModalTitle').innerHTML = '<i class="fas fa-edit"></i> Editar Vuelo';
    document.getElementById('vueloId').value = vuelo.id;
    document.getElementById('vueloOrigen').value = vuelo.origen;
    document.getElementById('vueloDestino').value = vuelo.destino;
    document.getElementById('vueloFecha').value = vuelo.fecha;
    document.getElementById('vueloAerolinea').value = vuelo.aerolinea;
    document.getElementById('vueloHoraSalida').value = vuelo.hora_salida;
    document.getElementById('vueloHoraLlegada').value = vuelo.hora_llegada;
    document.getElementById('vueloPrecio').value = vuelo.precio;
    document.getElementById('vueloAsientos').value = vuelo.asientos;
    document.getElementById('vueloDuracion').value = vuelo.duracion;

    document.getElementById('vueloModal').classList.add('active');
}

// Delete Vuelo
async function deleteVuelo(id) {
    if (confirm('Estas seguro de eliminar este vuelo?')) {
        await ipcRenderer.invoke('delete-vuelo', id);
        loadVuelos();
    }
}

// Save Vuelo
document.getElementById('vueloForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const vuelo = {
        origen: document.getElementById('vueloOrigen').value,
        destino: document.getElementById('vueloDestino').value,
        fecha: document.getElementById('vueloFecha').value,
        aerolinea: document.getElementById('vueloAerolinea').value,
        hora_salida: document.getElementById('vueloHoraSalida').value,
        hora_llegada: document.getElementById('vueloHoraLlegada').value,
        precio: parseInt(document.getElementById('vueloPrecio').value),
        asientos: parseInt(document.getElementById('vueloAsientos').value),
        duracion: document.getElementById('vueloDuracion').value
    };

    const id = document.getElementById('vueloId').value;

    if (id) {
        vuelo.id = parseInt(id);
        await ipcRenderer.invoke('update-vuelo', vuelo);
    } else {
        await ipcRenderer.invoke('add-vuelo', vuelo);
    }

    closeVueloModal();
    loadVuelos();
});

// ==========================================
// RESERVAS CRUD
// ==========================================
async function loadReservas() {
    const reservas = await ipcRenderer.invoke('get-reservas');
    const vuelos = await ipcRenderer.invoke('get-vuelos');
    const tbody = document.getElementById('reservasTable');
    tbody.innerHTML = '';

    reservas.forEach(r => {
        const vuelo = vuelos.find(v => v.id === r.vuelo_id);
        const ruta = vuelo ? `${vuelo.origen} → ${vuelo.destino}` : 'N/A';
        const badgeClass = r.estado === 'confirmada' ? 'badge-confirmed' :
                          r.estado === 'pendiente' ? 'badge-pending' : 'badge-cancelled';
        const claseLabel = { economica: 'Economica', ejecutiva: 'Ejecutiva', primera: 'Primera' };

        tbody.innerHTML += `
            <tr>
                <td><strong>${r.codigo}</strong></td>
                <td>${r.pasajero}</td>
                <td>${r.dni}</td>
                <td>${ruta}</td>
                <td>${claseLabel[r.clase] || r.clase}</td>
                <td>${r.pasajeros}</td>
                <td><strong>$${(r.precio_total || 0).toLocaleString('es-AR')}</strong></td>
                <td><span class="badge ${badgeClass}">${r.estado || 'confirmada'}</span></td>
                <td>
                    <button class="btn-edit" onclick="editReserva(${r.id})"><i class="fas fa-edit"></i></button>
                    <button class="btn-delete" onclick="deleteReserva(${r.id})"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `;
    });

    if (reservas.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;color:#999;padding:30px;">No hay reservas registradas</td></tr>';
    }
}

// Add Reserva
document.getElementById('btnAddReserva').addEventListener('click', () => {
    document.getElementById('reservaModalTitle').innerHTML = '<i class="fas fa-ticket-alt"></i> Nueva Reserva';
    document.getElementById('reservaForm').reset();
    document.getElementById('reservaId').value = '';
    // Generate random code
    document.getElementById('reservaCodigo').value = 'SKY-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    document.getElementById('reservaModal').classList.add('active');
});

function closeReservaModal() {
    document.getElementById('reservaModal').classList.remove('active');
}

// Edit Reserva
async function editReserva(id) {
    const reservas = await ipcRenderer.invoke('get-reservas');
    const reserva = reservas.find(r => r.id === id);
    if (!reserva) return;

    document.getElementById('reservaModalTitle').innerHTML = '<i class="fas fa-edit"></i> Editar Reserva';
    document.getElementById('reservaId').value = reserva.id;
    document.getElementById('reservaCodigo').value = reserva.codigo;
    document.getElementById('reservaVueloId').value = reserva.vuelo_id;
    document.getElementById('reservaPasajero').value = reserva.pasajero;
    document.getElementById('reservaDni').value = reserva.dni;
    document.getElementById('reservaEmail').value = reserva.email;
    document.getElementById('reservaTelefono').value = reserva.telefono;
    document.getElementById('reservaClase').value = reserva.clase;
    document.getElementById('reservaPasajeros').value = reserva.pasajeros;
    document.getElementById('reservaPrecioTotal').value = reserva.precio_total;
    document.getElementById('reservaEstado').value = reserva.estado || 'confirmada';

    document.getElementById('reservaModal').classList.add('active');
}

// Delete Reserva
async function deleteReserva(id) {
    if (confirm('Estas seguro de eliminar esta reserva?')) {
        await ipcRenderer.invoke('delete-reserva', id);
        loadReservas();
    }
}

// Save Reserva
document.getElementById('reservaForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const reserva = {
        codigo: document.getElementById('reservaCodigo').value,
        vuelo_id: parseInt(document.getElementById('reservaVueloId').value),
        pasajero: document.getElementById('reservaPasajero').value,
        dni: document.getElementById('reservaDni').value,
        email: document.getElementById('reservaEmail').value,
        telefono: document.getElementById('reservaTelefono').value,
        clase: document.getElementById('reservaClase').value,
        pasajeros: parseInt(document.getElementById('reservaPasajeros').value),
        precio_total: parseInt(document.getElementById('reservaPrecioTotal').value),
        estado: document.getElementById('reservaEstado').value
    };

    const id = document.getElementById('reservaId').value;

    if (id) {
        reserva.id = parseInt(id);
        await ipcRenderer.invoke('update-reserva', reserva);
    } else {
        await ipcRenderer.invoke('add-reserva', reserva);
    }

    closeReservaModal();
    loadReservas();
});
