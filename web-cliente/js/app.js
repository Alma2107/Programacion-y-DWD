/* ==========================================
   SkyVuelos - Logica Principal
   ========================================== */

// ==========================================
// Configuracion de API
// ==========================================
// Cambia esta URL si tu servidor XAMPP esta en otra ubicacion
const API_URL = 'http://localhost/api-vuelos';

// Intentar conectar a la API, si no esta disponible usa datos locales
let usandoAPI = false;

async function verificarAPI() {
    try {
        const response = await fetch(`${API_URL}/vuelos.php`, { signal: AbortSignal.timeout(3000) });
        if (response.ok) {
            usandoAPI = true;
            console.log('Conectado a la API PHP/MySQL');
            const indicator = document.getElementById('apiIndicator');
            if (indicator) {
                indicator.textContent = 'Conectado a Base de Datos';
                indicator.className = 'api-indicator api-connected';
            }
            return true;
        }
    } catch (e) {
        console.log('API no disponible, usando datos locales');
    }
    usandoAPI = false;
    const indicator = document.getElementById('apiIndicator');
    if (indicator) {
        indicator.textContent = 'Modo Local (sin XAMPP)';
        indicator.className = 'api-indicator api-local';
    }
    return false;
}

// Verificar API al cargar la pagina
verificarAPI();

// Base de datos de vuelos local (fallback cuando no hay API)
const vuelosDB = [
    {
        id: 1,
        origen: "Buenos Aires",
        destino: "Bariloche",
        fecha: "2025-07-15",
        hora_salida: "08:30",
        hora_llegada: "10:45",
        aerolinea: "Aerolineas Argentinas",
        precio: 45000,
        asientos: 32,
        duracion: "2h 15m"
    },
    {
        id: 2,
        origen: "Buenos Aires",
        destino: "Bariloche",
        fecha: "2025-07-15",
        hora_salida: "14:00",
        hora_llegada: "16:20",
        aerolinea: "FlyBondi",
        precio: 38000,
        asientos: 15,
        duracion: "2h 20m"
    },
    {
        id: 3,
        origen: "Buenos Aires",
        destino: "Cordoba",
        fecha: "2025-07-20",
        hora_salida: "07:00",
        hora_llegada: "08:20",
        aerolinea: "Aerolineas Argentinas",
        precio: 28000,
        asientos: 45,
        duracion: "1h 20m"
    },
    {
        id: 4,
        origen: "Buenos Aires",
        destino: "Mendoza",
        fecha: "2025-08-01",
        hora_salida: "09:15",
        hora_llegada: "11:10",
        aerolinea: "JetSMART",
        precio: 35000,
        asientos: 20,
        duracion: "1h 55m"
    },
    {
        id: 5,
        origen: "Buenos Aires",
        destino: "Miami",
        fecha: "2025-08-10",
        hora_salida: "22:00",
        hora_llegada: "06:30",
        aerolinea: "Aerolineas Argentinas",
        precio: 180000,
        asientos: 18,
        duracion: "8h 30m"
    },
    {
        id: 6,
        origen: "Buenos Aires",
        destino: "Madrid",
        fecha: "2025-09-01",
        hora_salida: "20:00",
        hora_llegada: "12:00",
        aerolinea: "Iberia",
        precio: 230000,
        asientos: 25,
        duracion: "12h 00m"
    },
    {
        id: 7,
        origen: "Buenos Aires",
        destino: "Roma",
        fecha: "2025-09-05",
        hora_salida: "21:30",
        hora_llegada: "14:00",
        aerolinea: "Alitalia",
        precio: 250000,
        asientos: 10,
        duracion: "13h 30m"
    },
    {
        id: 8,
        origen: "Buenos Aires",
        destino: "Cancun",
        fecha: "2025-08-20",
        hora_salida: "06:00",
        hora_llegada: "14:30",
        aerolinea: "LATAM",
        precio: 195000,
        asientos: 8,
        duracion: "8h 30m"
    },
    {
        id: 9,
        origen: "Cordoba",
        destino: "Buenos Aires",
        fecha: "2025-07-25",
        hora_salida: "10:00",
        hora_llegada: "11:20",
        aerolinea: "FlyBondi",
        precio: 22000,
        asientos: 50,
        duracion: "1h 20m"
    },
    {
        id: 10,
        origen: "Mendoza",
        destino: "Buenos Aires",
        fecha: "2025-08-05",
        hora_salida: "16:30",
        hora_llegada: "18:25",
        aerolinea: "JetSMART",
        precio: 32000,
        asientos: 35,
        duracion: "1h 55m"
    },
    {
        id: 11,
        origen: "Rosario",
        destino: "Bariloche",
        fecha: "2025-07-18",
        hora_salida: "07:45",
        hora_llegada: "10:30",
        aerolinea: "Aerolineas Argentinas",
        precio: 52000,
        asientos: 22,
        duracion: "2h 45m"
    },
    {
        id: 12,
        origen: "Buenos Aires",
        destino: "Salta",
        fecha: "2025-08-15",
        hora_salida: "11:00",
        hora_llegada: "13:30",
        aerolinea: "LATAM",
        precio: 40000,
        asientos: 28,
        duracion: "2h 30m"
    },
    {
        id: 13,
        origen: "Salta",
        destino: "Buenos Aires",
        fecha: "2025-08-22",
        hora_salida: "15:00",
        hora_llegada: "17:30",
        aerolinea: "Aerolineas Argentinas",
        precio: 38000,
        asientos: 40,
        duracion: "2h 30m"
    },
    {
        id: 14,
        origen: "Buenos Aires",
        destino: "Rosario",
        fecha: "2025-07-28",
        hora_salida: "08:00",
        hora_llegada: "08:50",
        aerolinea: "FlyBondi",
        precio: 18000,
        asientos: 60,
        duracion: "0h 50m"
    },
    {
        id: 15,
        origen: "Cordoba",
        destino: "Mendoza",
        fecha: "2025-08-08",
        hora_salida: "12:00",
        hora_llegada: "13:15",
        aerolinea: "JetSMART",
        precio: 25000,
        asientos: 30,
        duracion: "1h 15m"
    }
];

// Reservas almacenadas (localStorage)
let reservas = JSON.parse(localStorage.getItem('reservas') || '[]');

// DOM Elements
const btnBuscar = document.getElementById('btnBuscar');
const resultsSection = document.getElementById('resultados');
const resultsGrid = document.getElementById('resultsGrid');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const reservaForm = document.getElementById('reservaForm');
const confirmOverlay = document.getElementById('confirmOverlay');
const btnCloseConfirm = document.getElementById('btnCloseConfirm');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');
const contactForm = document.getElementById('contactForm');

let selectedFlight = null;

// ==========================================
// Mobile Menu Toggle
// ==========================================
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ==========================================
// Set minimum date to today
// ==========================================
const fechaInput = document.getElementById('fecha');
const today = new Date().toISOString().split('T')[0];
fechaInput.setAttribute('min', today);

// ==========================================
// Search Flights
// ==========================================
btnBuscar.addEventListener('click', async () => {
    const origen = document.getElementById('origen').value;
    const destino = document.getElementById('destino').value;
    const fecha = document.getElementById('fecha').value;
    const pasajeros = parseInt(document.getElementById('pasajeros').value);

    if (usandoAPI) {
        // Buscar vuelos desde la API PHP/MySQL
        try {
            const params = new URLSearchParams();
            if (origen) params.append('origen', origen);
            if (destino) params.append('destino', destino);
            if (fecha) params.append('fecha', fecha);

            const url = `${API_URL}/vuelos.php` + (params.toString() ? `?${params}` : '');
            const response = await fetch(url);
            let results = await response.json();

            // Filtrar por asientos disponibles
            results = results.filter(v => v.asientos >= pasajeros);

            // Asegurar que precio sea numero
            results = results.map(v => ({ ...v, precio: Number(v.precio), asientos: Number(v.asientos), id: Number(v.id) }));

            displayResults(results, pasajeros);
        } catch (error) {
            console.error('Error al buscar vuelos en API:', error);
            buscarLocal(origen, destino, fecha, pasajeros);
        }
    } else {
        buscarLocal(origen, destino, fecha, pasajeros);
    }
});

function buscarLocal(origen, destino, fecha, pasajeros) {
    let results = vuelosDB.filter(vuelo => {
        let match = true;
        if (origen && vuelo.origen !== origen) match = false;
        if (destino && vuelo.destino !== destino) match = false;
        if (fecha && vuelo.fecha !== fecha) match = false;
        if (vuelo.asientos < pasajeros) match = false;
        return match;
    });

    if (!origen && !destino && !fecha) {
        results = [...vuelosDB];
    }

    displayResults(results, pasajeros);
}

// ==========================================
// Display Results
// ==========================================
function displayResults(flights, pasajeros) {
    resultsSection.style.display = 'block';
    resultsGrid.innerHTML = '';

    if (flights.length === 0) {
        resultsGrid.innerHTML = `
            <div class="no-results">
                <i class="fas fa-plane-slash"></i>
                <h3>No se encontraron vuelos</h3>
                <p>Intenta con otros criterios de busqueda</p>
            </div>
        `;
        resultsSection.scrollIntoView({ behavior: 'smooth' });
        return;
    }

    flights.forEach(vuelo => {
        const card = document.createElement('div');
        card.className = 'flight-card';
        card.innerHTML = `
            <div class="flight-route">
                <div class="flight-cities">
                    ${vuelo.origen} <span class="flight-arrow"><i class="fas fa-arrow-right"></i></span> ${vuelo.destino}
                </div>
                <div class="flight-time">
                    <i class="fas fa-clock"></i> ${vuelo.hora_salida} - ${vuelo.hora_llegada}
                </div>
            </div>
            <div class="flight-details">
                <div class="flight-airline"><i class="fas fa-plane"></i> ${vuelo.aerolinea}</div>
                <div class="flight-duration"><i class="fas fa-hourglass-half"></i> Duracion: ${vuelo.duracion}</div>
                <div class="flight-seats"><i class="fas fa-chair"></i> ${vuelo.asientos} asientos disponibles</div>
            </div>
            <div class="flight-price">
                <div class="price">$${vuelo.precio.toLocaleString('es-AR')}</div>
                <div class="per-person">por persona</div>
            </div>
            <button class="btn-reserve" data-id="${vuelo.id}">
                <i class="fas fa-ticket-alt"></i> Reservar
            </button>
        `;
        resultsGrid.appendChild(card);
    });

    // Add event listeners to reserve buttons
    document.querySelectorAll('.btn-reserve').forEach(btn => {
        btn.addEventListener('click', () => {
            const flightId = parseInt(btn.dataset.id);
            openReservationModal(flightId, pasajeros);
        });
    });

    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// ==========================================
// Reservation Modal
// ==========================================
function openReservationModal(flightId, pasajeros) {
    selectedFlight = vuelosDB.find(v => v.id === flightId);
    if (!selectedFlight) return;

    const modalFlightInfo = document.getElementById('modalFlightInfo');
    modalFlightInfo.innerHTML = `
        <div class="flight-summary">
            <p><strong><i class="fas fa-plane-departure"></i> ${selectedFlight.origen} → ${selectedFlight.destino}</strong></p>
            <p><i class="fas fa-calendar"></i> ${formatDate(selectedFlight.fecha)} | <i class="fas fa-clock"></i> ${selectedFlight.hora_salida} - ${selectedFlight.hora_llegada}</p>
            <p><i class="fas fa-plane"></i> ${selectedFlight.aerolinea} | <i class="fas fa-hourglass-half"></i> ${selectedFlight.duracion}</p>
            <p><i class="fas fa-users"></i> ${pasajeros} pasajero(s)</p>
            <p class="summary-price"><i class="fas fa-tag"></i> Precio: $${(selectedFlight.precio * pasajeros).toLocaleString('es-AR')}</p>
        </div>
    `;

    // Store pasajeros for form submission
    reservaForm.dataset.pasajeros = pasajeros;

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
    reservaForm.reset();
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
});

// ==========================================
// Submit Reservation
// ==========================================
reservaForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value;
    const dni = document.getElementById('dni').value;
    const email = document.getElementById('email').value;
    const telefono = document.getElementById('telefono').value;
    const clase = document.getElementById('clase').value;
    const pasajeros = parseInt(reservaForm.dataset.pasajeros) || 1;

    // Calculate price with class multiplier
    let multiplicador = 1;
    if (clase === 'ejecutiva') multiplicador = 1.5;
    if (clase === 'primera') multiplicador = 2;

    const precioTotal = selectedFlight.precio * pasajeros * multiplicador;
    const codigoReserva = generateTicketCode();

    const reserva = {
        codigo: codigoReserva,
        vuelo_id: selectedFlight.id,
        origen: selectedFlight.origen,
        destino: selectedFlight.destino,
        fecha: selectedFlight.fecha,
        hora: selectedFlight.hora_salida,
        aerolinea: selectedFlight.aerolinea,
        pasajero: nombre,
        dni: dni,
        email: email,
        telefono: telefono,
        clase: clase,
        pasajeros: pasajeros,
        precio_total: precioTotal,
        fecha_reserva: new Date().toISOString()
    };

    if (usandoAPI) {
        // Guardar reserva en la base de datos MySQL via API
        try {
            const response = await fetch(`${API_URL}/reservas.php`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(reserva)
            });
            const result = await response.json();
            if (result.success) {
                reserva.codigo = result.codigo || reserva.codigo;
                console.log('Reserva guardada en base de datos:', result);
            }
        } catch (error) {
            console.error('Error al guardar en API, guardando localmente:', error);
            reservas.push(reserva);
            localStorage.setItem('reservas', JSON.stringify(reservas));
        }
    } else {
        // Guardar localmente en localStorage
        reservas.push(reserva);
        localStorage.setItem('reservas', JSON.stringify(reservas));
    }

    // Update available seats locally
    selectedFlight.asientos -= pasajeros;

    closeModal();
    showConfirmation(reserva);
});

// ==========================================
// Show Confirmation
// ==========================================
function showConfirmation(reserva) {
    const claseNombre = {
        'economica': 'Economica',
        'ejecutiva': 'Ejecutiva',
        'primera': 'Primera Clase'
    };

    const confirmDetails = document.getElementById('confirmDetails');
    confirmDetails.innerHTML = `
        <div class="confirm-details">
            <div class="ticket-code">${reserva.codigo}</div>
            <p><strong>Vuelo:</strong> ${reserva.origen} → ${reserva.destino}</p>
            <p><strong>Fecha:</strong> ${formatDate(reserva.fecha)}</p>
            <p><strong>Hora:</strong> ${reserva.hora}</p>
            <p><strong>Aerolinea:</strong> ${reserva.aerolinea}</p>
            <p><strong>Pasajero:</strong> ${reserva.pasajero}</p>
            <p><strong>DNI:</strong> ${reserva.dni}</p>
            <p><strong>Clase:</strong> ${claseNombre[reserva.clase]}</p>
            <p><strong>Pasajeros:</strong> ${reserva.pasajeros}</p>
            <p><strong>Total:</strong> <span style="color: var(--primary); font-weight: 700;">$${reserva.precio_total.toLocaleString('es-AR')}</span></p>
        </div>
        <p style="font-size: 0.85rem; color: var(--gray-dark);">Se envio la confirmacion a: ${reserva.email}</p>
    `;

    confirmOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

btnCloseConfirm.addEventListener('click', () => {
    confirmOverlay.classList.remove('active');
    document.body.style.overflow = '';
});

confirmOverlay.addEventListener('click', (e) => {
    if (e.target === confirmOverlay) {
        confirmOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ==========================================
// Contact Form
// ==========================================
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Mensaje enviado correctamente! Te contactaremos pronto.');
    contactForm.reset();
});

// ==========================================
// Utility Functions
// ==========================================
function formatDate(dateStr) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateStr + 'T12:00:00').toLocaleDateString('es-AR', options);
}

function generateTicketCode() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = 'SKY-';
    for (let i = 0; i < 6; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
}

// ==========================================
// Header scroll effect
// ==========================================
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.background = 'rgba(26, 26, 46, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.3)';
    } else {
        header.style.background = 'rgba(26, 26, 46, 0.95)';
        header.style.boxShadow = 'none';
    }
});
