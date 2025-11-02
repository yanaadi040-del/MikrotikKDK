// --- KONFIGURASI PENTING! ---
// Ganti dengan IP Publik server API Anda dari Langkah 1
const API_BASE_URL = 'http://8.219.139.52:5000'; 
// -----------------------------

// Fungsi untuk mengambil data System Resources
async function fetchResources() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/resources`);
        if (!response.ok) throw new Error('Network response was not ok');
        
        const data = await response.json();
        
        // Memasukkan data ke HTML
        document.getElementById('cpu-load').textContent = `${data['cpu-load']}%`;
        document.getElementById('free-memory').textContent = data['free-memory'];
        document.getElementById('uptime').textContent = data['uptime'];
        document.getElementById('board-name').textContent = data['board-name'];
        
        // Menghapus style 'loading'
        document.getElementById('cpu-load').classList.remove('loading');
        // ... (bisa ditambahkan untuk elemen lain)
        
    } catch (error) {
        console.error('Gagal mengambil resources:', error);
        // Tampilkan error di dashboard
        document.getElementById('card-resources').innerHTML += '<p style="color:red;">Gagal memuat data resource.</p>';
    }
}

// Fungsi untuk mengambil daftar Interface
async function fetchInterfaces() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/interfaces`);
        if (!response.ok) throw new Error('Network response was not ok');

        const interfaces = await response.json();
        
        const listElement = document.getElementById('interface-list');
        listElement.innerHTML = ''; // Kosongkan daftar 'Loading...'

        interfaces.forEach(iface => {
            // Kita hanya tampilkan interface yang aktif (running)
            if (iface.running === 'true') {
                const li = document.createElement('li');
                li.textContent = `${iface.name} (Tipe: ${iface.type})`;
                listElement.appendChild(li);
            }
        });
        
    } catch (error) {
        console.error('Gagal mengambil interfaces:', error);
        document.getElementById('interface-list').innerHTML = '<li style="color:red;">Gagal memuat data interface.</li>';
    }
}

// Fungsi untuk memanggil semua fungsi update
function updateAllData() {
    console.log("Memperbarui data...");
    fetchResources();
    fetchInterfaces();
}

// --- Menjalankan Fungsi ---

// 1. Panggil semua fungsi saat halaman pertama kali dimuat
document.addEventListener('DOMContentLoaded', updateAllData);

// 2. Atur interval untuk update data setiap 5 detik (5000 milidetik)
setInterval(updateAllData, 5000);