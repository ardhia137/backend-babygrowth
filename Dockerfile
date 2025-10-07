# --- Tahap 1: Build ---
# Gunakan base image Node.js versi 18 yang ringan (Alpine)
FROM node:18-slim AS builder

# Tentukan direktori kerja di dalam container
WORKDIR /app

# Salin package.json dan package-lock.json terlebih dahulu
# Ini memanfaatkan cache Docker, sehingga 'npm ci' tidak berjalan setiap kali kode berubah
COPY package*.json ./

# Install dependensi secara bersih menggunakan package-lock.json
RUN npm ci

# Salin sisa kode aplikasi ke dalam direktori kerja
COPY . .

# --- Tahap 2: Production ---
# Gunakan base image yang lebih kecil untuk production
FROM node:18-slim

WORKDIR /app

# Salin dependensi yang sudah di-install dari tahap 'builder'
COPY --from=builder /app/node_modules ./node_modules

# Salin kode aplikasi dari tahap 'builder'
COPY --from=builder /app .

# Expose port yang digunakan oleh aplikasi Hapi.js Anda
# Ganti 9000 jika Anda menggunakan port lain di dalam kode
EXPOSE 3213

# Perintah untuk menjalankan aplikasi saat container dimulai
# GANTI 'src/server.js' jika file utama server Anda berbeda
CMD ["node", "src/server/server.js"]