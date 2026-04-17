# 📚 PENJELASAN LENGKAP REACT & PROYEK ANDA

---

## 🎯 BAGIAN 1: REACT DARI DASAR

### A. Apa itu React?

**Analogi Sederhana:**
Bayangkan React seperti **sistem LEGO yang dinamis**.

- Setiap **component** adalah LEGO block kecil yang dapat digunakan ulang
- Anda dapat **menggabungkan** block-block ini untuk membuat struktur yang lebih besar
- Saat satu block berubah, block yang menggunakannya **otomatis ter-update**
- Anda **tidak perlu** menyusun ulang seluruh bangunan, hanya bagian yang berubah

**Sebenarnya apa React itu?**
React adalah library JavaScript yang memudahkan Anda membuat user interface (UI) yang **interaktif dan dinamis**. React membuat halaman web terasa "hidup" - mereka responsif, cepat, dan selalu mengikuti data terbaru.

---

### B. Konsep Penting dalam React

#### 1. **Component** (Komponen)

**Definisi:** Sepotong UI yang dapat digunakan kembali.

**Analogi:** Seperti **mesin di pabrik**. Setiap mesin punya:

- **Input** (bahan baku) = Props
- **Proses internal** = Logic dalam component
- **Output** (hasil akhir) = JSX yang ditampilkan

**Contoh component:**

```jsx
// Contoh sederhana component
function Tombol({ teks }) {
  // "teks" adalah input (props)
  return <button>{teks}</button>; // Output JSX
}
```

#### 2. **JSX** (JavaScript XML)

**Apa itu?** Syntax yang terlihat seperti HTML tapi sebenarnya JavaScript.

**Analogi:** JSX adalah **cara React untuk menulis HTML dalam JavaScript**. React kemudian akan mengubah JSX menjadi JavaScript biasa.

```jsx
// JSX - terlihat seperti HTML
const element = <h1>Hello World</h1>;

// Sebenarnya, React mengubahnya menjadi:
const element = React.createElement("h1", null, "Hello World");
```

#### 3. **Props** (Properties)

**Definisi:** Data yang dikirim DARI parent component KE child component.

**Analogi:** Props seperti **tas berisi hadiah dari orang tua ke anak**.

- Orang tua (parent) memberi hadiah (props)
- Anak (child) menerima dan menggunakannya
- **Anak TIDAK bisa mengubah hadiah**, hanya menggunakannya

```jsx
// Parent component mengirim props
<Card title="Film Terbaik" />;

// Child component menerima props
function Card({ title }) {
  return <div>{title}</div>;
}
```

#### 4. **State** (Kondisi)

**Definisi:** Data yang BERUBAH-UBAH dan membuat component me-render ulang.

**Analogi:** State seperti **kipas angin dengan remote control**.

- Remote adalah cara mengubah state
- Saat tombol ditekan (state berubah), kipas berputar berbeda
- Jika tidak menekan (state tetap), kipas tetap sama

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0); // count = state, setCount = remote

  return (
    <div>
      <p>Anda klik {count} kali</p>
      <button onClick={() => setCount(count + 1)}>Klik</button>
    </div>
  );
}
```

#### 5. **useEffect** (Efek Samping)

**Definisi:** Hook yang menjalankan kode **saat component pertama kali muncul atau saat ada perubahan tertentu**.

**Analogi:** useEffect seperti **alarm di handphone**.

- Saat alarm berbunyi (dependency berubah), Anda melakukan sesuatu (menjalankan function)
- Jika tidak ada dependency, alarm berbunyi sekali waktu (component pertama kali muncul)

```jsx
useEffect(() => {
  // Kode ini dijalankan saat component pertama kali muncul
  console.log("Component mounted!");
}, []); // [] = dependency (alarm tidak akan berbunyi lagi)
```

---

## 🏗️ BAGIAN 2: STRUKTUR PROYEK ANDA

### Folder Structure Anda:

```
project-react-next/
├── src/
│   ├── pages/              ← Halaman-halaman website
│   │   ├── index.tsx       ← Halaman utama (/)
│   │   ├── profile.tsx     ← Halaman profile (/profile)
│   │   ├── api/            ← Backend routes (API)
│   │   │   └── hello.ts    ← Endpoint /api/hello
│   │   └── details/
│   │       └── [id].tsx    ← Dynamic page (/details/123)
│   ├── components/         ← Reusable UI pieces (saat ini kosong)
│   ├── helpers/            ← Utility functions
│   └── styles/             ← CSS files
├── package.json            ← Project dependencies
└── next.config.ts          ← Next.js configuration
```

### Penjelasan Setiap Folder:

#### 📄 **`pages/`** - Halaman Website

**Fungsi:** Setiap file `.tsx` di sini otomatis menjadi URL route.

**Contoh:**

- `pages/index.tsx` → URL: `http://localhost:3000` (root)
- `pages/profile.tsx` → URL: `http://localhost:3000/profile`
- `pages/details/[id].tsx` → URL: `http://localhost:3000/details/123` (dynamic)

**Analogi:** Seperti **peta kota**. Setiap file adalah lokasi yang bisa dikunjungi.

#### 🔧 **`api/`** - Backend Routes

**Fungsi:** Membuat API endpoint tanpa perlu server terpisah.

**Contoh:**

- `pages/api/hello.ts` → Accessible via `http://localhost:3000/api/hello`

**Analogi:** API seperti **resepsionis di hotel**. Pengunjung (frontend) minta informasi, resepsionis memberikan jawabannya.

#### 🧩 **`components/`** - Reusable Components

**Fungsi:** Komponen yang dapat digunakan di banyak halaman.

**Contoh yang bisa dibuat:**

```jsx
// components/MovieCard.tsx
export function MovieCard({ movie }) {
  return (
    <div>
      <img src={movie.image} />
      <p>{movie.title}</p>
    </div>
  );
}
```

Kemudian bisa digunakan di halaman manapun:

```jsx
import { MovieCard } from "@/components/MovieCard";

export default function Home() {
  return <MovieCard movie={movie1} />;
}
```

---

## 📥📤 BAGIAN 3: EXPORT & IMPORT (Sangat Penting!)

### Apa itu Export?

**Export** = **Membuat sesuatu public/tersedia untuk file lain**.

**Analogi:** Export seperti **mengumumkan di kelas**. Guru mengatakan "Ada yang mau tugas ini?" dan beberapa siswa mengambilnya.

### Apa itu Import?

**Import** = **Mengambil sesuatu yang di-export dari file lain**.

**2 Jenis Export:**

#### 1️⃣ **Named Export**

```jsx
// file: Button.tsx
// ✅ EXPORT - membuat button public
export function Button() {
  return <button>Klik Saya</button>;
}

// file: App.tsx
// ✅ IMPORT - mengambil Button
import { Button } from "./components/Button";
// Perhatian: Harus pakai kurung kurawal { } karena named export

function App() {
  return <Button />;
}
```

#### 2️⃣ **Default Export**

```jsx
// file: Home.tsx
// ✅ EXPORT DEFAULT
export default function Home() {
  return <h1>Home Page</h1>;
}

// file: App.tsx
// ✅ IMPORT - bisa pakai nama apapun
import HomePage from "./pages/Home";
// Tidak perlu kurung kurawal { }

function App() {
  return <HomePage />;
}
```

### Kapan Pakai Mana?

- **Named Export**: Ketika ada banyak things yang di-export dari satu file
- **Default Export**: Ketika satu file punya satu purpose utama

### Import Paths dalam Proyek Anda:

```jsx
// ❌ Tidak bagus (relative paths)
import { something } from "../../helpers/utils";

// ✅ Lebih bagus (jika dikonfigurasi di tsconfig.json)
import { something } from "@/helpers/utils";
```

---

## 🔄 BAGIAN 4: FLOW DATA DALAM PROYEK ANDA

### Alur Kerja Proyek Movie:

```
┌─────────────────────────────────────────────────────────────┐
│                     HALAMAN UTAMA (index.tsx)               │
├─────────────────────────────────────────────────────────────┤
│ 1. Component di-mount (pertama kali muncul)                 │
│ 2. useEffect dijalankan → Ke API IMDB                       │
│ 3. Dapat daftar 6 film                                      │
│ 4. Tampilkan 6 film sebagai grid                            │
│ 5. User klik satu film → Go to /details/[id]               │
└─────────────────────────────────────────────────────────────┘
                            ↓
                    Axios.get() API CALL
                            ↓
┌─────────────────────────────────────────────────────────────┐
│              HALAMAN DETAIL (details/[id].tsx)              │
├─────────────────────────────────────────────────────────────┤
│ 1. Component di-mount dengan id dari URL                    │
│ 2. useEffect mendeteksi route.query.id berubah              │
│ 3. Fetch detail film dari API IMDB pakai ID                 │
│ 4. Tampilkan poster, plot, genre, dan aktor                 │
└─────────────────────────────────────────────────────────────┘
```

### Konfigurasi API:

Proyek Anda menggunakan **axios** untuk komunikasi dengan API:

```jsx
import axios from "axios";

// GET request
const response = await axios.get("https://api.imdbapi.dev/titles");
```

---

## 🎨 BAGIAN 5: TEKNOLOGI DI PROYEK ANDA

| Teknologi        | Fungsi                                             |
| ---------------- | -------------------------------------------------- |
| **Next.js**      | Framework React dengan file-based routing otomatis |
| **React**        | Library untuk membuat UI interaktif                |
| **TypeScript**   | JavaScript dengan type safety                      |
| **Tailwind CSS** | Utility-first CSS framework                        |
| **Axios**        | HTTP client untuk fetch data                       |

---

## ✅ RINGKASAN CHECKLIST

- ✅ React adalah library untuk UI interaktif
- ✅ Component adalah blok LEGO yang dapat digunakan ulang
- ✅ Props adalah data DARI parent TO child (read-only)
- ✅ State adalah data yang berubah (BISA DIUBAH)
- ✅ useEffect menjalankan kode saat component mount atau dependency berubah
- ✅ Pages di folder pages/ otomatis menjadi routes
- ✅ API folder untuk membuat backend endpoints
- ✅ Export membuat sesuatu public, Import mengambilnya
- ✅ Proyek Anda: Frontend ambil data dari IMDB API, display di halaman

---

**Sekarang mari kita lihat kode Anda dengan komentar detail!** 👇
