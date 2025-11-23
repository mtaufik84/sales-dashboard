# Sales Dashboard

Dashboard penjualan sederhana (React + Express) untuk menampilkan dan menganalisis data penjualan dari CSV.

## Struktur proyek
- [README.md](README.md)
- backend/
  - [backend/.env](backend/.env)
  - [backend/package.json](backend/package.json)
  - data/
    - [backend/data/DATA_FINAL_PENJUALAN.csv](backend/data/DATA_FINAL_PENJUALAN.csv)
  - src/
    - [backend/src/dataLoader.js](backend/src/dataLoader.js) — fungsi utama:
      - [`loadData`](backend/src/dataLoader.js)
      - [`getAllData`](backend/src/dataLoader.js)
      - [`getDataById`](backend/src/dataLoader.js)
      - [`getFilteredData`](backend/src/dataLoader.js)
      - [`getStatistics`](backend/src/dataLoader.js)
      - [`getUniqueValues`](backend/src/dataLoader.js)
    - [backend/src/server.js](backend/src/server.js)
    - routes/
      - [backend/src/routes/penjualanRoutes.js](backend/src/routes/penjualanRoutes.js) — router API untuk `/api/penjualan`
- frontend/
  - [frontend/index.html](frontend/index.html)
  - [frontend/package.json](frontend/package.json)
  - [frontend/tailwind.config.js](frontend/tailwind.config.js)
  - [frontend/vite.config.js](frontend/vite.config.js)
  - public/
    - [frontend/public/](frontend/public/)
  - src/
    - [frontend/src/App.jsx](frontend/src/App.jsx)
    - [frontend/src/index.css](frontend/src/index.css)
    - [frontend/src/main.jsx](frontend/src/main.jsx)
    - components/
      - [frontend/src/components/Dashboard.jsx](frontend/src/components/Dashboard.jsx)
      - [frontend/src/components/FilterPanel.jsx](frontend/src/components/FilterPanel.jsx)
      - [frontend/src/components/Navbar.jsx](frontend/src/components/Navbar.jsx)
      - [frontend/src/components/TableView.jsx](frontend/src/components/TableView.jsx)
    - pages/
      - [frontend/src/pages/DataPage.jsx](frontend/src/pages/DataPage.jsx)
      - [frontend/src/pages/DetailPage.jsx](frontend/src/pages/DetailPage.jsx)
      - [frontend/src/pages/HomePage.jsx](frontend/src/pages/HomePage.jsx)
      - [frontend/src/pages/NotFoundPage.jsx](frontend/src/pages/NotFoundPage.jsx)
    - services/
      - [frontend/src/services/api.js](frontend/src/services/api.js) — klien API:
        - [`penjualanAPI.getAll`](frontend/src/services/api.js)
        - [`penjualanAPI.getById`](frontend/src/services/api.js)
        - [`penjualanAPI.getStats`](frontend/src/services/api.js)
        - [`penjualanAPI.getFilters`](frontend/src/services/api.js)
        - wrapper: [`getAllPenjualan`](frontend/src/services/api.js), [`getPenjualanById`](frontend/src/services/api.js), [`getPenjualanStats`](frontend/src/services/api.js), [`getFilterOptions`](frontend/src/services/api.js)
        - formatter: [`formatCurrency`](frontend/src/services/api.js), [`formatNumber`](frontend/src/services/api.js), [`formatDate`](frontend/src/services/api.js)

## Menjalankan proyek

Prerequisite: Node.js 18+ direkomendasikan.

1. Backend
   - Masuk ke folder backend:
     ```sh
     cd backend
     ```
   - Install dependency:
     ```sh
     npm install
     ```
   - Pastikan file CSV ada di [backend/data/DATA_FINAL_PENJUALAN.csv](backend/data/DATA_FINAL_PENJUALAN.csv) dan variabel environment (opsional) di [backend/.env](backend/.env).
   - Jalankan server:
     ```sh
     npm run start
     ```
   - Server akan memuat data CSV saat startup via [`loadData`](backend/src/dataLoader.js) dan mengekspose API di `http://localhost:5000/api/penjualan` (atau sesuai `PORT`).

2. Frontend
   - Masuk ke folder frontend:
     ```sh
     cd frontend
     ```
   - Install dependency:
     ```sh
     npm install
     ```
   - Jalankan dev server:
     ```sh
     npm run dev
     ```
   - Aplikasi frontend memakai base API dari `import.meta.env.VITE_API_URL` atau default `http://localhost:5000/api`. Lihat [frontend/src/services/api.js](frontend/src/services/api.js).

## Endpoints utama (backend)
- GET /api/penjualan — daftar data (pagination, filter, sort, search) — implementasi: [backend/src/routes/penjualanRoutes.js](backend/src/routes/penjualanRoutes.js) menggunakan [`getFilteredData`](backend/src/dataLoader.js)
- GET /api/penjualan/stats — statistik ringkasan berdasarkan filter — route: [backend/src/routes/penjualanRoutes.js](backend/src/routes/penjualanRoutes.js) (menggunakan [`getStatistics`](backend/src/dataLoader.js))
- GET /api/penjualan/filters — daftar nilai unik untuk filter (tahun, bulan, marketplace, kategori) — route: [backend/src/routes/penjualanRoutes.js](backend/src/routes/penjualanRoutes.js) (menggunakan [`getUniqueValues`](backend/src/dataLoader.js))
- GET /api/penjualan/:id — detail baris berdasarkan ID — route: [backend/src/routes/penjualanRoutes.js](backend/src/routes/penjualanRoutes.js) (menggunakan [`getDataById`](backend/src/dataLoader.js))

## Catatan implementasi
- Data dimuat ke memori saat startup lewat [`loadData`](backend/src/dataLoader.js). Jika dataset besar, pertimbangkan paging di stream atau basis data.
- Filter dan pencarian dilakukan di [`getFilteredData`](backend/src/dataLoader.js).
- Frontend memakai [`penjualanAPI`](frontend/src/services/api.js) untuk berkomunikasi dengan backend, dan wrapper seperti [`getAllPenjualan`](frontend/src/services/api.js) dipakai di komponen halaman seperti [frontend/src/pages/DataPage.jsx](frontend/src/pages/DataPage.jsx) dan [frontend/src/components/TableView.jsx](frontend/src/components/TableView.jsx).

## Debugging cepat
- Lihat log server di terminal tempat backend berjalan. Error handler global ada di [backend/src/server.js](backend/src/server.js).
- Cek network di browser devtools untuk permintaan ke API; format respons dimodifikasi oleh interceptor di [frontend/src/services/api.js](frontend/src/services/api.js).

## Kontribusi
Buat branch baru, lakukan perubahan, dan buka PR. Gunakan linting sesuai [frontend/package.json](frontend/package.json) script `lint` sebelum commit.

## Lisensi
Tentukan lisensi proyek sesuai kebutuhan.

<!-- End of README -->
