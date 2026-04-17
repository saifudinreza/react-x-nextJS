/**
 * ================================
 * src/pages/index.tsx
 * ================================
 * 
 * HALAMAN UTAMA / HOME PAGE
 * URL: http://localhost:3000/
 * 
 * Fungsi Utama:
 * - Fetch data film dari IMDB API
 * - Tampilkan 6 film terbaru sebagai grid
 * - User bisa klik film untuk melihat detail
 * 
 * Flow:
 * 1. Component di-mount (pertama kali muncul)
 * 2. useEffect dijalankan → memanggil getData()
 * 3. getData() fetch dari API → simpan di state (movieList)
 * 4. Component re-render → tampilkan 6 film dari state
 * 5. User klik film → navigate ke /details/[id]
 */

// ================================
// 📥 IMPORT SECTION (Pengambilan dari library/file lain)
// ================================

// IMAGE COMPONENT dari Next.js - untuk optimize gambar otomatis
import Image from "next/image";

// FONT dari Google, sudah dikonfigurasi
import { Geist, Geist_Mono } from "next/font/google";

// HOOKS dari React
// useState = untuk manage state (data yang bisa berubah)
// useEffect = untuk side effects (fetch data, subscribe, etc)
import { useEffect, useState } from "react";

// AXIOS = HTTP client untuk fetch data dari API
import axios from "axios";

// ROUTER dari Next.js - untuk navigate ke halaman lain
import { useRouter } from "next/router";

// ================================
// 🎨 FONT SETUP
// ================================

// Ini hanya setup styling, jangan khawatir untuk saat ini
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ================================
// 🔧 COMPONENT: Home
// ================================

/**
 * Home Component
 * 
 * Ini adalah DEFAULT EXPORT - artinya saat file ini di-import,
 * component ini akan diambil secara otomatis tanpa perlu {...}
 * 
 * Analogi: Ini adalah "produk utama" dari toko ini.
 */
const Home = () => {
  // ===============================================
  // 📊 STATE MANAGEMENT (Deklarasi data yang bisa berubah)
  // ===============================================
  
  /**
   * movieList = state untuk menyimpan daftar film
   * setMovielist = function untuk mengubah movieList
   * 
   * Analogi:
   * - movieList seperti "tas berisi film"
   * - setMovielist seperti "tangan yang mengisi tas"
   * 
   * Saat setMovielist dipanggil, React otomatis re-render component
   * (menggambar ulang UI dengan data terbaru)
   */
  const [movieList, setMovielist] = useState([]);
  // ⬆️ useState([]) = state dimulai dengan array kosong

  /**
   * router = object dari Next.js yang berisi info tentang URL saat ini
   * 
   * Kegunaan:
   * - router.query = ambil parameter dari URL
   * - router.push() = navigate ke halaman lain
   */
  const router = useRouter();

  // ===============================================
  // 🔄 ASYNC FUNCTION: Fetch Data dari API
  // ===============================================
  
  /**
   * getData()
   * 
   * Fungsi ini:
   * 1. Fetch data dari IMDB API
   * 2. Simpan hasilnya di state movieList
   * 3. Console.log untuk verifikasi
   * 
   * Mengapa async?
   * - Karena fetch API memakan waktu
   * - Kita harus tunggu response dari server sebelum lanjut
   */
  const getData = async () => {
    // 1️⃣ FETCH dari API
    const res = await axios.get("https://api.imdbapi.dev/titles");
    // ⬆️ await = tunggu sampai data datang dari server
    
    // 2️⃣ SHOW DI CONSOLE untuk debugging
    console.log(res.data.titles);
    // ⬆️ res.data.titles = array berisi daftar film
    
    // 3️⃣ SIMPAN KE STATE
    setMovielist(res.data.titles);
    // ⬆️ Saat setMovielist dijalankan, component otomatis re-render
    //   dengan data film terbaru
  };

  // ===============================================
  // 🎯 EFFECT HOOK: Jalankan saat Component Mount
  // ===============================================
  
  /**
   * useEffect()
   * 
   * Hook ini menjalankan function di dalamnya saat:
   * - Component pertama kali muncul (mount)
   * 
   * Dependency Array: []
   * - [] (kosong) = jalankan hanya 1x saat mount
   * - [count] = jalankan setiap kali count berubah
   * - tanpa array = jalankan setiap kali component re-render (BAHAYA!)
   * 
   * Analogi:
   * - Seperti alarm yang berbunyi 1x saat Anda bangun
   * - Jika alarm ada dependency, berbunyi setiap kali event terjadi
   */
  useEffect(() => {
    // Panggil getData() saat component pertama kali muncul
    getData();
  }, []); // dependency array kosong = jalankan 1x saat mount
  // ⬆️ PENTING: Jika tidak pakai [], akan infinite loop!

  // ===============================================
  // 🎨 RETURN: JSX (Apa yang ditampilkan)
  // ===============================================
  
  /**
   * JSX = JavaScript XML
   * Terlihat seperti HTML tapi sebenarnya JavaScript
   * 
   * React akan mengubah JSX ini menjadi DOM elements
   */
  return (
    <div className={`w-full  bg-zinc-50 font-sans dark:bg-black`}>
      {/* Container utama dengan margin dan flex centering */}
      <div className="flex justify-center mx-auto mt-8 ">
        <div>
          {/* Heading Section */}
          <div className="flex flex-row">
            <h1 className="text-3xl text-white mb-4">Your recent movies</h1>
            {/* ⬆️ Judul halaman */}
          </div>

          {/* Movie Grid Section */}
          <div className="flex flex-row gap-x-4">
            {/* 
              🔄 MAP FUNCTION: Loop melalui movieList
              
              .map() adalah function built-in JavaScript untuk looping
              Setiap item (movie) akan di-render sebagai kartu (card)
              
              Analogi:
              movieList = [film1, film2, film3, ...]
              .map() = "untuk setiap film, buatkan satu kartu"
            */}
            {movieList.slice(0, 6).map((movie: any) => (
              // slice(0, 6) = ambil hanya 6 film pertama
              
              // Setiap kartu film dibungkus dalam div
              <div
                // onClick = saat user klik, jalankan function
                onClick={() => router.push(`/details/${movie.id}`)}
                // ⬆️ Navigasi ke halaman detail dengan ID film
                // `...` = template string (string dengan variabel)
                
                key={movie.id}
                // ⬆️ key = untuk React identify elemen mana yang berubah
                // HARUS UNIQUE! jangan pakai index
                
                className="flex w-[100px] shrink-0 cursor-pointer flex-col items-center gap-y-2 transition-transform hover:scale-110"
              >
                {/* IMAGE - menggunakan Image component dari Next.js */}
                <div className="relative h-[200px] w-full overflow-hidden rounded-lg">
                  <Image
                    src={movie.primaryImage.url}  {/* URL gambar dari API */}
                    alt={movie.primaryTitle}       {/* Deskripsi gambar (SEO) */}
                    fill                           {/* Isi container parent */}
                    sizes="200px"                  {/* Responsive image size */}
                    className="object-cover"       {/* Crop gambar agar fit */}
                  />
                </div>

                {/* JUDUL FILM */}
                <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
                  {movie.primaryTitle}
                  {/* ⬆️ {} = variabel/expression dalam JSX */}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ================================
// 📤 EXPORT DEFAULT
// ================================

/**
 * export default Home
 * 
 * EXPORT = membuat component ini PUBLIC (bisa diimport dari file lain)
 * DEFAULT = saat file ini di-import, ambil component ini secara otomatis
 * 
 * Contoh import di file lain:
 * 
 * import Home from './pages/index';  ✅ BENAR
 * import { Home } from './pages/index'; ❌ SALAH (karena default export)
 */
export default Home;
