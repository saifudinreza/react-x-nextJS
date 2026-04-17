/**
 * ================================
 * src/pages/details/[id].tsx
 * ================================
 *
 * HALAMAN DETAIL FILM
 * URL Pattern: http://localhost:3000/details/123
 *              (123 = ID film dari database)
 *
 * [id] = DYNAMIC ROUTE
 * Artinya file ini bisa menghandle berbagai URL
 * Setiap angka berbeda = query yang berbeda
 *
 * Fungsi Utama:
 * - Ambil ID film dari URL
 * - Fetch detail lengkap film dari IMDB API pakai ID tersebut
 * - Tampilkan poster, plot, genre, dan aktor-aktrisnya
 *
 * Flow:
 * 1. User klik film di halaman utama
 * 2. Navigate ke /details/[ID]
 * 3. router.query.id = mendapatkan ID dari URL
 * 4. useEffect mendeteksi router.query.id berubah
 * 5. Fetch detail film dari API
 * 6. Set state movieDetail = data film lengkap
 * 7. Tampilkan semua informasi
 */

// ================================
// 📥 IMPORT SECTION
// ================================

// Router dari Next.js untuk akses parameter URL dan navigate
import { useRouter } from "next/router";

// Axios untuk HTTP request ke API
import axios from "axios";

// Image component Next.js untuk optimize gambar
import Image from "next/image";

// React Hooks untuk state management dan side effects
import { useEffect, useState } from "react";

// ================================
// 🔧 COMPONENT: MovieDetail
// ================================

/**
 * movidetail Component (Note: nama seharusnya "MovieDetail" untuk convention)
 *
 * Ini adalah functional component yang di-export sebagai default
 */
const movidetail = () => {
  // ===============================================
  // 📊 STATE MANAGEMENT
  // ===============================================

  /**
   * router = object berisi informasi URL saat ini
   *
   * Kegunaan:
   * - router.query.id = dapatkan [id] dari URL
   *   Contoh: /details/tt0111161
   *           router.query.id = "tt0111161"
   */
  const router = useRouter();

  /**
   * movieDetail = state untuk menyimpan detail film yang di-fetch
   * setMovieDetail = function untuk mengubah state
   *
   * Dimulai dengan null (tidak ada data) sampai API response tiba
   * Setelah data diambil: movieDetail = { title: "Film A", plot: "...", ... }
   */
  const [movieDetail, setMovieDetail] = useState(null);

  // ===============================================
  // 🔄 ASYNC FUNCTION: Fetch Detail Film
  // ===============================================

  /**
   * getDetailData()
   *
   * Fungsi ini:
   * 1. Ambil ID dari URL (router.query.id)
   * 2. Fetch detail film dari API pakai ID tersebut
   * 3. Simpan response ke state movieDetail
   * 4. Console.log untuk debugging
   *
   * Mengapa dipisah dari getData()?
   * - Karena ini di-trigger oleh perubahan router.query.id
   * - Bukan saat component pertama kali mount
   */
  const getDetailData = async () => {
    // 1️⃣ CONSTRUCT URL dengan ID dari parameter
    const url = `https://api.imdbapi.dev/titles/${router.query.id}`;
    // ⬆️ Template string: `...${variabel}...`
    // Contoh: router.query.id = "tt0111161"
    // URL menjadi: "https://api.imdbapi.dev/titles/tt0111161"

    // 2️⃣ FETCH dari API
    const res = await axios.get(url);
    // ⬆️ await = tunggu sampai API respond

    // 3️⃣ SIMPAN KE STATE
    setMovieDetail(res.data);
    // ⬆️ res.data = object berisi semua info film
    //   { title, plot, genres, stars, primaryImage, ... }

    // 4️⃣ DEBUG - lihat apa yang diterima
    console.log(res.data);
  };

  // ===============================================
  // 🎯 EFFECT HOOK: Jalankan saat router.query.id Berubah
  // ===============================================

  /**
   * useEffect dengan Dependency
   *
   * Kali ini dependency-nya = [router.query.id]
   * Artinya: jalankan function SETIAP KALI router.query.id berubah
   *
   * Mengapa perlu ini?
   * - router.query.id awalnya undefined saat component mount
   * - Setelah Next.js selesai parse URL, router.query.id terisi
   * - Saat itu kita fetch data
   *
   * Jika user navigate ke film lain (/details/film2),
   * router.query.id berubah → useEffect dijalankan lagi → fetch data baru
   */
  useEffect(() => {
    // Cek apakah router.query.id sudah tersedia
    if (router.query.id) {
      // ⬆️ Jika sudah ada ID, baru fetch
      // Jika tidak ada check ini, akan fetch dengan ID undefined
      getDetailData();
    }
  }, [router.query.id]); // ← dependency array dengan router.query.id
  // ⬆️ Jalankan setiap kali router.query.id berubah

  // ===============================================
  // 🎨 RETURN: JSX (UI yang ditampilkan)
  // ===============================================

  return (
    // Outer container - center content vertically dan horizontally
    <div className=" flex h-screen justify-center items-center">
      {/* Main content wrapper */}
      <div className="flex flex-col justify-center items-center gap-y-4 max-w-[1000px]">
        {/* Row layout: Poster di kiri, Info di kanan */}
        <div className="flex flex-row gap-x-4 ">
          {/* LEFT SIDE: POSTER IMAGE */}
          <div>
            <Image
              src={movieDetail?.primaryImage?.url}
              // ⬆️ ?. = optional chaining
              // Jika movieDetail masih null atau tidak punya primaryImage,
              // jangan error, cukup return undefined

              alt={movieDetail?.primaryTitle}
              width={300}
              height={300}
              className="rounded-lg"
            />
          </div>

          {/* RIGHT SIDE: MOVIE INFORMATION */}
          <div>
            {/* JUDUL FILM */}
            <h1 className="text-3xl text-white mt-8 ">
              {movieDetail?.primaryTitle}
              {/* ⬆️ Tampilkan judul film */}
            </h1>

            {/* PLOT / DESKRIPSI FILM */}
            <h2>{movieDetail?.plot}</h2>
            {/* ⬆️ Sinopsis / ringkasan cerita */}

            {/* GENRE TAGS */}
            <div className="flex flex-row mt-2 mb-2">
              {/* 
                🔄 MAP GENRES
                
                movieDetail?.genres = ["Action", "Thriller", "Drama", ...]
                .map() = untuk setiap genre, buat satu tag badge
              */}
              {movieDetail?.genres?.map((genre: any) => (
                <p
                  key={genre}
                  // ⬆️ key = setiap genre harus punya unique identifier
                  // Di sini pakai genre name sendiri (karena genre unique)

                  className="border border-green-300 rounded-full text-sm px-2 py-1 mr-2 text-green-300"
                >
                  {genre}
                  {/* ⬆️ Tampilkan nama genre */}
                </p>
              ))}
            </div>

            {/* CAST / AKTOR-AKTRIS */}
            <div className="flex flex-row gap-x-4">
              {/* 
                🔄 MAP ACTORS/STARS
                
                movieDetail?.stars = 
                [
                  { displayName: "Tom Hanks", primaryImage: {...} },
                  { displayName: "Meg Ryan", primaryImage: {...} },
                  ...
                ]
              */}
              {movieDetail?.stars?.map((star: any) => (
                // Container untuk satu aktor
                <div className="">
                  {/* FOTO AKTOR DALAM CIRCLE */}
                  <div className=" max-h-[80px] max-w-[80px] overflow-hidden rounded-full">
                    <Image
                      src={star.primaryImage.url}
                      // ⬆️ URL foto aktor dari API

                      alt={star.displayName}
                      width={80}
                      height={80}
                      className="rounded-lg object-cover w-[80px] h-[80px]"
                    />
                  </div>

                  {/* NAMA AKTOR */}
                  <div className="max-w-[80px] text-center">
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      {star.displayName}
                      {/* ⬆️ Nama aktor yang ditampilkan di bawah foto */}
                    </p>
                  </div>
                </div>
              ))}
            </div>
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
 * export default movidetail
 *
 * Membuat component ini bisa diakses dari Next.js routing system
 *
 * File ini: /pages/details/[id].tsx
 * Otomatis bisa diakses via: /details/123
 *
 * Next.js secara otomatis menggunakan export default dari pages/
 * Jadi tidak perlu import di file lain untuk routing
 */
export default movidetail;

/**
 * ================================
 * 📝 KESIMPULAN PAGE INI
 * ================================
 *
 * Alur kerja:
 * 1. User klik film di index.tsx → router.push(`/details/${movie.id}`)
 * 2. Browser navigate ke /details/[ID-FILM]
 * 3. File ini (details/[id].tsx) di-load
 * 4. router.query.id tercapai → useEffect dijalankan
 * 5. getDetailData() fetch detail film dari API
 * 6. movieDetail state ter-update → component re-render
 * 7. Tampilkan semua informasi lengkap film
 *
 * Data Flow:
 * API IMDB → axios.get() → response → setMovieDetail() → state update → re-render → tampilkan
 */
