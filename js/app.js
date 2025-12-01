const navBtns = document.querySelectorAll('.nav-btn');
const views = document.querySelectorAll('.view');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupNavigation();
    loadInventory();
});

// Navigation
function setupNavigation() {
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const viewName = btn.dataset.view;
            switchView(viewName);
            updateActiveNav(btn);
        });
    });
}

function switchView(viewName) {
    views.forEach(v => v.classList.remove('active'));
    document.getElementById(`${viewName}-view`).classList.add('active');

    if (viewName === 'movements') loadMovements();
    if (viewName === 'alerts') loadAlerts();
    if (viewName === 'reports') loadReports();
}

function updateActiveNav(btn) {
    navBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

// Load Inventory (static dummy data)
function loadInventory() {
    const tbody = document.getElementById('inventory-tbody');
    tbody.innerHTML = `
        <tr>
            <td>FRESA-R8-12MM</td>
            <td>Fresa de Radio 8mm</td>
            <td>HERRAMIENTA</td>
            <td>Datos no conectados</td>
            <td>Datos no conectados</td>
            <td>Datos no conectados</td>
            <td><span class="badge badge-success">OK</span></td>
            <td>Datos no conectados</td>
            <td>
                <button class="btn-icon" onclick="editItem('FRESA-R8-12MM')"><i class="fas fa-edit"></i></button>
                <button class="btn-icon" onclick="moveItem('FRESA-R8-12MM')"><i class="fas fa-arrows-alt"></i></button>
            </td>
        </tr>
        <tr>
            <td>TORNO-5HP</td>
            <td>Torno Industrial 5HP</td>
            <td>MAQUINADO</td>
            <td>Datos no conectados</td>
            <td>Datos no conectados</td>
            <td>Datos no conectados</td>
            <td><span class="badge badge-warning">BAJO</span></td>
            <td>Datos no conectados</td>
            <td>
                <button class="btn-icon" onclick="editItem('TORNO-5HP')"><i class="fas fa-edit"></i></button>
                <button class="btn-icon" onclick="moveItem('TORNO-5HP')"><i class="fas fa-arrows-alt"></i></button>
            </td>
        </tr>
    `;
}

// Load Movements (static dummy data)
function loadMovements() {
    const tbody = document.getElementById('movements-tbody');
    tbody.innerHTML = `
        <tr>
            <td>Datos no conectados</td>
            <td><span class="badge badge-info">ENTRADA</span></td>
            <td>Datos no conectados</td>
            <td>Datos no conectados</td>
            <td>Datos no conectados</td>
            <td>Datos no conectados</td>
            <td>Datos no conectados</td>
            <td><span class="badge badge-success">Completado</span></td>
        </tr>
    `;
}

// Load Alerts (static dummy data)
function loadAlerts() {
    const detail = document.getElementById('alerts-detail');
    detail.innerHTML = `
        <div class="alert-item alert-critical">
            <span class="alert-title">FRESA-PLANA-10MM - Stock Crítico</span>
            <span class="alert-value">Datos no conectados</span>
        </div>
    `;
}

// Load Reports (static dummy data)
function loadReports() {
    console.log('Reports loaded - Datos no conectados');
}

// Edit Item
function editItem(itemId) {
    // Static dummy data
    document.getElementById('item-code').value = itemId;
    document.getElementById('item-name').value = 'Datos no conectados';
    document.getElementById('item-stock').value = 'Datos no conectados';
    document.getElementById('item-min').value = 'Datos no conectados';
    document.getElementById('item-max').value = 'Datos no conectados';
    document.getElementById('item-location').value = 'Datos no conectados';
    openModal('item-modal');
}

// Move Item
function moveItem(itemId) {
    document.getElementById('movement-item').value = itemId;
    openModal('movement-modal');
}

// New Movement
function newMovement() {
    document.getElementById('movement-form').reset();
    openModal('movement-modal');
}

// New Location
function newLocation() {
    alert('Función no implementada aún');
}

// View Location
function viewLocation(location) {
    alert('Función no implementada aún');
}

// Modal Functions
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function closeModal() {
    document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
}

// Close modal on X click
document.querySelectorAll('.close-modal').forEach(btn => {
    btn.addEventListener('click', closeModal);
});

// Close modal on outside click
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
});

// Form Submissions
document.getElementById('item-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Función no implementada aún');
    closeModal();
});

document.getElementById('movement-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Función no implementada aún');
    closeModal();
});