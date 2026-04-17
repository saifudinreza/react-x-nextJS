# ❓ FAQ - Pertanyaan Umum React (Sesuai Proyek Anda)

---

## Q1: Mengapa harus pakai `useState`? Tidak bisa pakai variabel biasa?

**Answer:**

Tidak, tidak bisa! Mari saya tunjukkan perbedaannya:

### ❌ TIDAK BEKERJA - Pakai variabel biasa:

```jsx
function Counter() {
  let count = 0; // ← Variabel biasa, BUKAN state

  const handleClick = () => {
    count = count + 1;
    console.log(count); // ✅ Console menunjukkan angka bertambah
  };

  return (
    <div>
      <p>Count: {count}</p> {/* ❌ UI TIDAK BERUBAH! */}
      <button onClick={handleClick}>Klik</button>
    </div>
  );
}
```

**Masalah:**

- count memang berubah (bisa dilihat di console)
- TAPI UI tidak update
- React tidak tahu harus re-render component

### ✅ BERFUNGSI - Pakai useState:

```jsx
function Counter() {
  const [count, setCount] = useState(0); // ← State

  const handleClick = () => {
    setCount(count + 1); // ← Panggil setState
  };

  return (
    <div>
      <p>Count: {count}</p> {/* ✅ UI BERUBAH! */}
      <button onClick={handleClick}>Klik</button>
    </div>
  );
}
```

**Alasan:**

- setState() memberitahu React bahwa state berubah
- React otomatis re-render component dengan data terbaru
- UI selalu sync dengan data

**Analogi:** useState adalah notifikasi untuk React agar tahu harus update UI

---

## Q2: Bagaimana alur fetch data di proyek saya?

**Answer:**

Perhatikan flow di `index.tsx`:

```
STEP 1: Component pertama kali render
         ↓ (movieList masih kosong array [])
         ↓ Tampilkan grid kosong

STEP 2: useEffect dijalankan (karena mount)
         ↓
         ↓ getData() dimulai

STEP 3: axios.get("https://api.imdbapi.dev/titles")
         ↓
         ↓ ⏳ TUNGGU response dari server (tidak instant!)

STEP 4: Response tiba
         ↓
         ↓ setMovielist(res.data.titles)
         ↓ State movieList berubah!

STEP 5: React mendeteksi perubahan
         ↓
         ↓ 🔄 Component re-render
         ↓ Kali ini movieList = [film1, film2, film3, ...]

STEP 6: User melihat 6 film ✅
```

**Code di index.tsx:**

```jsx
const Home = () => {
  const [movieList, setMovielist] = useState([]); // ← Initial: kosong

  const getData = async () => {
    const res = await axios.get("https://api.imdbapi.dev/titles");
    setMovielist(res.data.titles); // ← Update state
  };

  useEffect(() => {
    getData(); // ← Panggil saat mount
  }, []); // ← Dependency kosong = hanya 1x

  return (
    <div>
      {movieList.map(
        (
          movie, // ← Loop state yang sudah terupdate
        ) => (
          <MovieCard key={movie.id} movie={movie} />
        ),
      )}
    </div>
  );
};
```

---

## Q3: Kapan menggunakan `await` dalam fetch data?

**Answer:**

`await` digunakan untuk **menunggu hasil dari operasi async**.

```jsx
const getData = async () => {
  // Tanpa await → kode langsung lanjut
  // axios.get() masih sedang fetch
  const res = axios.get(...);  // ❌ SALAH!
  console.log(res);  // ❌ res masih Promise, data belum datang!
  setMovielist(res.data.titles);  // ❌ Error! res belum ada
};

// ⬆️ Akan error karena res belum selesai fetch


// Dengan await → tunggu sampai hasil datang
const getData = async () => {
  const res = await axios.get(...);  // ✅ TUNGGU sampai response datang
  console.log(res);  // ✅ res sudah ada data!
  setMovielist(res.data.titles);  // ✅ Berfungsi!
};
```

**Rule of thumb:**

- Jika operasi memakan waktu (network request, file read, dll) → pakai `await`
- Jika operasi instant (manipulasi array, calculate, dll) → tidak perlu `await`

---

## Q4: Bagaimana cara navigate di Next.js? (Tidak pakai `<a>` tag)

**Answer:**

Gunakan `router.push()` dari `useRouter()`:

```jsx
import { useRouter } from "next/router";

export default function Home() {
  const router = useRouter(); // ← Get router instance

  return (
    <div>
      {/* ❌ TIDAK RECOMMENDED - biasa <a> tag reload halaman */}
      <a href="/profile">Profile</a>

      {/* ✅ RECOMMENDED - SPA navigation tanpa reload */}
      <button onClick={() => router.push("/profile")}>Go to Profile</button>

      {/* ✅ Dengan dynamic route */}
      <button onClick={() => router.push(`/details/${movieId}`)}>
        See Details
      </button>
    </div>
  );
}
```

**Mengapa `router.push()` lebih baik?**

- SPA navigation: halaman berubah tanpa reload browser
- Lebih cepat: tidak perlu re-download resources
- State persisten: data di memory tidak hilang
- Next.js handle route matching otomatis

**Contoh di proyek Anda:**

```jsx
// code di index.tsx
<MovieCard movie={movie} onClick={() => router.push(`/details/${movie.id}`)} />
```

---

## Q5: Apa bedanya `import { X } from` dan `import X from` ?

**Answer:**

### `import { X }` = Named Import

```jsx
// File: components/Button.tsx
export function Button() { ... }  // ← NAMED export
export function Input() { ... }

// Di file lain:
import { Button, Input } from '@/components/Button';  // ← Kurung kurawal
import { Button } from '@/components/Button';         // ← Hanya Button
```

**Kapan pakai:**

- File punya multiple exports
- Hanya gunakan yang diperlukan
- Alias bisa jadi berbeda: `import { Button as MyButton }`

### `import X from` = Default Import

```jsx
// File: pages/index.tsx
export default function Home() { ... }  // ← DEFAULT export

// Di file lain (Next.js routing):
import Home from '@/pages/index';  // ← Tidak perlu kurung kurawal
// ATAU
import HomePage from '@/pages/index';  // ← Alias bisa apa saja
```

**Kapan pakai:**

- File hanya punya satu export utama
- Next.js pages otomatis pakai default export
- Lebih simple untuk case sederhana

### Bisa Mixed (Named + Default):

```jsx
// File: components/Modal.tsx
export function Modal() { ... }        // ← Named export
export function useModal() { ... }     // ← Named export
export default Modal;                  // ← Default export

// Di file lain:
import Modal, { useModal } from '@/components/Modal';
//    ↑       ↑
//   Default   Named
```

---

## Q6: Mengapa harus pakai `key` di dalam `.map()`?

**Answer:**

`key` membantu React **identify elemen mana yang berubah**.

### ❌ TANPA KEY (Buruk):

```jsx
{
  movies.map(
    (
      movie,
      index, // ← index sebagai key
    ) => <MovieCard key={index} movie={movie} />,
  );
}
```

**Masalah:**

- Jika list di-sort, delete, atau reorder → index berubah
- React akan **re-render semua elemen** (tidak efficient)
- Bug mungkin terjadi (input value hilang, etc)

**Contoh masalah:**

```
Initial render:
[0] Film A (index=0, key=0)
[1] Film B (index=1, key=1)
[2] Film C (index=2, key=2)

Setelah delete Film A:
[0] Film B (index=0, key=0)  ← React pikir ini Film A yang berubah!
[1] Film C (index=1, key=1)  ← React pikir ini Film B yang berubah!
```

### ✅ DENGAN KEY yang unik (Baik):

```jsx
{
  movies.map((movie) => (
    <MovieCard key={movie.id} movie={movie} /> // ← Unik ID
  ));
}
```

**Keuntungan:**

- React tahu elemen mana yang berubah
- Hanya render elemen yang berubah (efficient)
- Tidak ada bug state/input

**Contoh:**

```
Initial render:
[id=1] Film A (key=1)
[id=2] Film B (key=2)
[id=3] Film C (key=3)

Setelah delete Film A:
[id=2] Film B (key=2)  ← React tahu masih Film B ✅
[id=3] Film C (key=3)  ← React tahu masih Film C ✅
```

**Rule:**

- ✅ Gunakan ID unik dari data (movie.id)
- ✅ Kalau tidak ada ID, buat sendiri (uuid)
- ❌ Jangan pakai index sebagai key
- ❌ Jangan pakai random value

**Di proyek Anda:**

```jsx
{
  movieList.map((movie) => (
    <MovieCard key={movie.id} movie={movie} /> // ✅ Pakai movie.id
  ));
}
```

---

## Q7: Gimana cara debug error di React?

**Answer:**

### Cara 1: Console.log (Paling Simpel)

```jsx
const getData = async () => {
  console.log("1. Start fetch"); // ← Checkpoint 1

  const res = await axios.get(url);

  console.log("2. Got response:", res); // ← Lihat apa yang diterima
  console.log("3. Data titles:", res.data.titles); // ← Extract data

  setMovielist(res.data.titles);

  console.log("4. State updated"); // ← Verify update
};
```

**Open Console:** Press `F12` → Tab `Console`
**Keuntungan:** Cepat, mudah
**Kerugian:** Hanya saat development, harus remove di production

### Cara 2: Debugger Browser

```jsx
const getData = async () => {
  debugger; // ← Pause di sini
  const res = await axios.get(url);
  debugger; // ← Pause lagi di sini
  setMovielist(res.data.titles);
};
```

**Cara:**

1. Press `F12` → Tab `Sources`
2. Run code
3. Akan pause di `debugger`
4. Bisa inspect variables, step through code

### Cara 3: React DevTools Browser Extension

**Install:** React DevTools extension
**Keuntungan:**

- Lihat component tree
- Inspect props/state
- Time-travel debugging

### Common Errors & Solutions:

**Error 1: "Cannot read property 'titles' of undefined"**

```jsx
// ❌ Problem: res.data belum ada
setMovielist(res.data.titles);

// ✅ Solution: Check dulu
console.log("Response:", res);
console.log("Data:", res.data);
console.log("Titles:", res.data?.titles); // ← Optional chaining
```

**Error 2: "movieList is not defined"**

```jsx
// ❌ Problem: movieList tidak di-initialize
{movieList.map(...)}

// ✅ Solution: Initialize sebagai state
const [movieList, setMovielist] = useState([]);
```

**Error 3: "Maximum update depth exceeded"**

```jsx
// ❌ Problem: Infinite loop
useEffect(() => {
  setData(...);  // ← Menyebabkan re-render
}, [data]);      // ← data berubah → useEffect lagi

// ✅ Solution: Dependency yang tepat
useEffect(() => {
  fetchData();
}, []);  // ← kosong = hanya 1x
```

---

## Q8: Bagaimana menghandle error di fetch API?

**Answer:**

Gunakan `try-catch`:

```jsx
const getData = async () => {
  try {
    // TRY = mencoba menjalankan kode
    const res = await axios.get("https://api.imdbapi.dev/titles");
    setMovielist(res.data.titles);
  } catch (error) {
    // CATCH = jika ada error, jalankan di sini
    console.error("Error fetching movies:", error);
    // Bisa:
    // - Show error message to user
    // - Set error state
    // - Retry fetch
  }
};
```

**Lebih detail:**

```jsx
const [movieList, setMovielist] = useState([]);
const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState(null);

const getData = async () => {
  setIsLoading(true);
  setError(null);

  try {
    const res = await axios.get("https://api.imdbapi.dev/titles");
    setMovielist(res.data.titles);
  } catch (error) {
    setError(error.message);
  } finally {
    // FINALLY = jalankan entah sukses atau error
    setIsLoading(false);
  }
};

// Render dengan conditional:
return (
  <div>
    {isLoading && <p>Loading...</p>}
    {error && <p>Error: {error}</p>}
    {movieList && <MovieList movies={movieList} />}
  </div>
);
```

---

## Q9: Kapan pakai `async/await` vs `.then()`?

**Answer:**

Keduanya sama, tapi `async/await` lebih readable:

### `.then()` style (Old):

```jsx
axios
  .get(url)
  .then((res) => {
    setData(res.data);
  })
  .catch((err) => {
    console.error(err);
  });
```

### `async/await` style (Modern):

```jsx
const fetch = async () => {
  try {
    const res = await axios.get(url);
    setData(res.data);
  } catch (err) {
    console.error(err);
  }
};
```

**Perbedaan:**

- Readability: `async/await` lebih seperti synchronous code
- Error handling: `try/catch` lebih natural
- Chaining: `.then()` lebih cocok untuk complex chaining

**Di proyek Anda:** Pakai `async/await` (modern & clean)

---

## Q10: Apakah saya perlu Redux atau Context API?

**Answer:**

**Untuk proyek Anda saat ini:** TIDAK PERLU

Redux/Context API untuk **state global yang kompleks**:

### Gunakan Redux/Context jika:

```jsx
const AuthContext = createContext();

// State yang dipakai semua halaman:
{
  user: { id, name, email },
  isLoggedIn: true,
  permissions: ['read', 'write', 'delete']
}
```

### Untuk proyek Anda, `useState` sudah cukup:

```jsx
// ✅ State lokal per halaman
const [movieList, setMovieList] = useState([]);
const [movieDetail, setMovieDetail] = useState(null);
```

**General Rule:**

- 1-2 halaman pakai state sama → `useState` cukup
- 5+ halaman pakai state sama → Pertimbangkan Context/Redux

---

## Q11: File `.tsx` vs `.ts` - bedanya apa?

**Answer:**

| Aspek   | .ts                         | .tsx                                          |
| ------- | --------------------------- | --------------------------------------------- |
| Isi     | Hanya TypeScript/JavaScript | TypeScript + JSX                              |
| Gunakan | Helpers, utilities, types   | React components                              |
| Contoh  | `helpers/api.ts`            | `components/Button.tsx`                       |
| Syntax  | `function getData() {...}`  | `function Button() { return <div>...</div> }` |

**Di proyek Anda:**

```
✅ pages/index.tsx      ← React component
❌ pages/index.ts       ← SALAH, ada JSX!

✅ api/hello.ts         ← Hanya handler function
✅ helpers/format.ts    ← Utility function
```

---

## Q12: Bagaimana cara membuat custom hook?

**Answer:**

Custom hook adalah function yang re-usable yang pakai React hooks.

**Contoh: useMovies hook**

```jsx
// File: hooks/useMovies.ts

import { useState, useEffect } from "react";
import axios from "axios";

/**
 * Custom Hook untuk fetch daftar film
 */
export function useMovies(limit = 6) {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovies = async () => {
      setIsLoading(true);
      try {
        const res = await axios.get("https://api.imdbapi.dev/titles");
        setMovies(res.data.titles.slice(0, limit));
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMovies();
  }, []);

  return { movies, isLoading, error };
}
```

**Penggunaan di component:**

```jsx
// pages/index.tsx

import { useMovies } from "@/hooks/useMovies";

export default function Home() {
  const { movies, isLoading, error } = useMovies(6);

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      {movies.map((m) => (
        <MovieCard key={m.id} movie={m} />
      ))}
    </div>
  );
}
```

**Keuntungan:**
✅ Code reusable di multiple components
✅ Logic terpusat
✅ Mudah di-test

---

## Q13: Optional Chaining (`?.`) - apa itu dan kapan pakai?

**Answer:**

Optional chaining untuk **akses property yang mungkin tidak ada**.

```jsx
// Tanpa optional chaining:
const title = movieDetail.primaryTitle;
// ❌ Error jika movieDetail = null!

// Dengan optional chaining:
const title = movieDetail?.primaryTitle;
// ✅ Jika movieDetail = null, return undefined (tidak error)
```

**Di proyek Anda:**

```jsx
{
  /* Saat data belum fetch, movieDetail = null */
}
<Image
  src={movieDetail?.primaryImage?.url}
  // ← Tidak error meski primaryImage belum ada
  alt={movieDetail?.primaryTitle}
/>;
```

**Equivalent tanpa optional chaining:**

```jsx
const title =
  movieDetail && movieDetail.primaryTitle ? movieDetail.primaryTitle : "";
// Panjang!

// vs dengan optional chaining:
const title = movieDetail?.primaryTitle ?? "";
// Singkat & readable!
```

---

## Q14: Bagaimana menangani loading state?

**Answer:**

```jsx
export default function Home() {
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(true); // ← Loading state

  const getData = async () => {
    setIsLoading(true); // ← Mulai loading

    try {
      const res = await axios.get("https://api.imdbapi.dev/titles");
      setMovieList(res.data.titles);
    } finally {
      setIsLoading(false); // ← Selesai loading
    }
  };

  useEffect(() => {
    getData();
  }, []);

  // Conditional render:
  if (isLoading) {
    return <div>Loading movies...</div>;
  }

  return (
    <div>
      {movieList.map((m) => (
        <MovieCard key={m.id} movie={m} />
      ))}
    </div>
  );
}
```

---

**Semoga FAQ ini membantu! 🎉**

Jika ada pertanyaan lagi, refer ke dokumentasi:

- `PENJELASAN_REACT.md` - Konsep dasar
- `GUIDE_MEMBUAT_COMPONENTS.md` - Membuat components
- `FLOWCHART_DATA_FLOW.md` - Alur data visual
