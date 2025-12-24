let users = JSON.parse(localStorage.getItem('users')) || [];
let currentUser = null;

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
}

function showLogin() { showPage('login-page'); }
function showRegister() { showPage('register-page'); }

function logout() {
    currentUser = null;
    showPage('login-page');
}

function register() {
    const username = document.getElementById('reg-username').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;
    if (username && email && password) {
        users.push({ username, email, password });
        localStorage.setItem('users', JSON.stringify(users));
        alert('Registrasi berhasil!');
        showLogin();
    } else {
        alert('Isi semua field!');
    }
}

function login() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        currentUser = user;
        showPage('dashboard-page');
        initDashboard();
    } else {
        alert('Login gagal!');
    }
}

function demoMode() {
    currentUser = { username: 'Demo', email: 'demo@example.com' };
    showPage('dashboard-page');
    initDashboard();
}

function initDashboard() {
    const ctx = document.getElementById('chart').getContext('2d');
    const chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['0s', '5s', '10s', '15s'],
            datasets: [{
                label: 'pH',
                data: [7.0, 7.2, 7.1, 7.3],
                borderColor: '#0984e3',
                backgroundColor: 'rgba(9, 132, 227, 0.1)'
            }, {
                label: 'TDS',
                data: [30, 32, 28, 35],
                borderColor: '#00b894',
                backgroundColor: 'rgba(0, 184, 148, 0.1)'
            }, {
                label: 'Kekeruhan',
                data: [2, 1.5, 2.5, 2],
                borderColor: '#fdcb6e',
                backgroundColor: 'rgba(253, 203, 110, 0.1)'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: true }
            }
        }
    });

    setInterval(() => {
        const ph = (Math.random() * 2 + 6.5).toFixed(1);
        const tds = Math.floor(Math.random() * 20 + 25);
        const turbidity = (Math.random() * 3 + 1).toFixed(1);
        document.getElementById('ph-value').textContent = ph;
        document.getElementById('tds-value').textContent = tds;
        document.getElementById('turbidity-value').textContent = turbidity;
        updateStatus('ph', ph, 6.5, 8.5);
        updateStatus('tds', tds, 0, 50);
        updateStatus('turbidity', turbidity, 0, 5);
        if (ph > 8.5) alert('Peringatan: pH tinggi!');
    }, 5000);
}

function updateStatus(id, value, min, max) {
    const statusEl = document.getElementById(id + '-status');
    if (value < min || value > max) {
        statusEl.className = 'status red';
        statusEl.textContent = 'Bahaya';
    } else if (value < min + 0.5 || value > max - 0.5) {
        statusEl.className = 'status yellow';
        statusEl.textContent = 'Peringatan';
    } else {
        statusEl.className = 'status green';
        statusEl.textContent = 'Aman';
    }
}

function submitReport() {
    const location = document.getElementById('location').value;
    const description = document.getElementById('description').value;
    const photo = document.getElementById('photo').files[0];
    if (location && description) {
        alert('Laporan dikirim!');
    } else {
        alert('Isi lokasi dan deskripsi!');
    }
}

function updateProfile() {
    const username = document.getElementById('profile-username').value;
    const email = document.getElementById('profile-email').value;
    if (currentUser) {
        currentUser.username = username;
        currentUser.email = email;
        localStorage.setItem('users', JSON.stringify(users));
        alert('Profil diperbarui!');
    }
}