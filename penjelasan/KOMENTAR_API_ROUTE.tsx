/**
 * ================================
 * src/pages/api/hello.ts
 * ================================
 * 
 * API ROUTE (Backend Endpoint)
 * URL: http://localhost:3000/api/hello
 * METHOD: GET, POST (default accept semua)
 * 
 * Apa itu Backend?
 * Backend = "server side" - logika yang berjalan di server
 * Frontend = "client side" - logika yang berjalan di browser user
 * 
 * Dalam proyek ini:
 * - index.tsx, profile.tsx = Frontend (berjalan di browser)
 * - api/hello.ts = Backend (berjalan di server Next.js)
 * 
 * Mengapa perlu Backend?
 * 1. Simpan data ke database
 * 2. Proses data sensitif (jangan di-frontend)
 * 3. Authenticate user
 * 4. Call third-party API secara aman
 * 5. dll
 * 
 * Dalam proyek ini, API ini tidak digunakan
 * Kita langsung fetch ke IMDB API dari frontend (index.tsx)
 * Tapi ada masalah: CORS error mungkin terjadi
 * Solusi: Gunakan API route ini untuk proxy ke IMDB
 */

// ================================
// 📥 IMPORT SECTION
// ================================

// Type definitions dari Next.js
// NextApiRequest = object berisi info tentang HTTP request dari client
// NextApiResponse = object untuk mengirim response kembali ke client
import type { NextApiRequest, NextApiResponse } from "next";

// ================================
// 🔧 TYPE DEFINITION
// ================================

/**
 * Data = struktur respons API ini
 * 
 * Analogi:
 * Interface seperti "template kotak pengiriman"
 * Kotak HARUS punya field "name: string"
 * Jika ada field lain, harus di-declare di sini
 * 
 * Keuntungan:
 * - Dokumentasi: orang tahu API ini return apa
 * - Type safety: jika nulis wrong field, TypeScript error
 */
type Data = {
  name: string;
};
// ⬆️ Artinya respons API formatnya: { name: "John Doe" }
// ⬆️ Field "name" HARUS string

// ================================
// 🔧 HANDLER FUNCTION
// ================================

/**
 * handler()
 * 
 * Ini adalah function yang dipanggil saat request masuk ke /api/hello
 * 
 * Parameter:
 * 1. req: NextApiRequest = data dari client
 *    - req.method = "GET", "POST", "DELETE", dll
 *    - req.query = URL parameters (?page=1 → query.page = "1")
 *    - req.body = POST data (JSON)
 *    - req.headers = header HTTP
 * 
 * 2. res: NextApiResponse = untuk mengirim respons
 *    - res.status(200) = HTTP status code
 *    - res.json() = kirim JSON response
 *    - res.send() = kirim text response
 * 
 * Contoh penggunaan:
 * 
 * // Client fetch API ini:
 * fetch('http://localhost:3000/api/hello')
 *   .then(res => res.json())
 *   .then(data => console.log(data))
 *   // Output: { name: "John Doe" }
 */
export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>,
) {
  // Cek method request
  if (req.method !== 'GET') {
    // ⬆️ Jika bukan GET, reject
    res.status(405).json({ name: "Method Not Allowed" });
    return;
  }

  // SEND RESPONSE
  res.status(200)  // 200 = OK (sukses)
    .json(
      // Kirim data JSON
      { name: "John Doe" }
      // ⬆️ Sesuai type Data yang didefinisikan di atas
    );
  
  // ⬆️ Full response:
  // HTTP Status: 200 OK
  // Body: { "name": "John Doe" }
}

// ================================
// 🔄 CONTOH PENGGUNAAN DI FRONTEND
// ================================

/*
// Contoh di component (seperti index.tsx):

async function getDataFromAPI() {
  // 1. FETCH dari API route kita
  const res = await axios.get('/api/hello');
  // ⬆️ Tidak perlu URL lengkap, bisa path relatif
  
  // 2. DATA dari response
  console.log(res.data); // { name: "John Doe" }
}

// Atau pakai fetch bawaan browser:
async function getDataFromAPI() {
  const res = await fetch('/api/hello');
  const data = await res.json();
  console.log(data); // { name: "John Doe" }
}
*/

// ================================
// 💡 BEST PRACTICE UNTUK API ROUTES
// ================================

/*
// BAD - Simpan semua logic di sini
export default function handler(req, res) {
  if (req.method === 'POST') {
    // 100 baris kode...
  }
}

// GOOD - Pisah logic ke folder lain
// helpers/userService.ts
export function saveUser(data) { ... }

// api/users.ts
import { saveUser } from '@/helpers/userService';
export default function handler(req, res) {
  if (req.method === 'POST') {
    saveUser(req.body);
  }
}
*/

// ================================
// 📝 CONTOH API ROUTE YANG LEBIH KOMPLEKS
// ================================

/*
// FILE: pages/api/movies/[id].ts
// URL: /api/movies/123

import { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';

type MovieResponse = {
  title: string;
  plot: string;
  genres: string[];
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<MovieResponse>
) {
  const { id } = req.query;
  // ⬆️ ambil [id] dari URL
  
  try {
    // Fetch dari IMDB API secara aman di backend
    const response = await axios.get(
      `https://api.imdbapi.dev/titles/${id}`
    );
    
    // Hanya return data yang perlu disimpan di variable lokal
    res.status(200).json({
      title: response.data.primaryTitle,
      plot: response.data.plot,
      genres: response.data.genres,
    });
  } catch (error) {
    // Error handling
    res.status(500).json({ 
      title: 'Error',
      plot: 'Failed to fetch movie',
      genres: []
    });
  }
}

// Frontend bisa pakai ini:
// const res = await axios.get(`/api/movies/${id}`);
*/

// ================================
// 📝 RINGKASAN API ROUTES
// ================================

/*
✅ KEUNTUNGAN API ROUTES:
1. Tidak perlu server terpisah
2. Backend dan frontend dalam satu proyek
3. Bisa access database dengan aman
4. Avoid CORS issues (frontend call backend yang sama origin)
5. Environment variables tersimpan aman

❌ KAPAN JANGAN PAKAI:
1. Proyek yang sangat kompleks (gunakan framework backend dedicated)
2. API yang dipakai oleh multiple frontend apps
3. Perlu performa tinggi dan scaling besar

✅ BEST PRACTICES:
1. Validasi input pakai library (joi, zod, etc)
2. Error handling yang proper
3. Middleware untuk auth, logging, dll
4. Pisah logic ke helpers/services
5. Use async/await jangan callback hell
6. Type everything (TypeScript)
*/
