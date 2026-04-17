# 🚀 GETTING STARTED - PANDUAN MEMULAI

**Selamat datang!** Berikut adalah panduan step-by-step untuk memulai belajar React dari dokumentasi yang telah dibuat.

---

## ⏱️ PERSIAPAN

### Yang Anda Butuhkan:

- ✅ VS Code sudah terbuka (proyek Anda)
- ✅ Browser (Chrome, Firefox, Edge)
- ✅ 30 menit - 2 jam tergantung pace Anda
- ✅ Kopi atau minuman favorit ☕

### Setup Proyek:

```bash
# Buka terminal di VS Code
# Atau gunakan terminal bawaan

# Pastikan Anda di folder proyek
cd "c:\Users\donoj\OneDrive\Documents\FILE CODING ALL\React\project-react-next"

# Install dependencies (jika belum)
npm install

# Jalankan proyek
npm run dev

# Buka browser
http://localhost:3000
```

---

## 📚 LANGKAH 1: BACA PENJELASAN DASAR (15 menit)

### ✅ OPEN FILE:

1. Di VS Code, buka file: `PENJELASAN_REACT.md`
2. Baca dengan **fokus penuh** - ini adalah foundation

### 📖 FOKUS PADA:

- **Bagian A:** Apa itu React (analogi LEGO)
- **Bagian B:** Konsep penting (Component, Props, State, useEffect)
- **Bagian C:** Export/Import

### 💭 SAAT MEMBACA:

- Henti sejenak untuk digest analogi
- Jangan skip bagian - semua penting
- Buat mental image dari analogi

### ✔️ CEK PEMAHAMAN:

Setelah baca, pastikan Anda bisa jawab:

- [ ] Apa itu React? (pakai analogi Anda sendiri)
- [ ] Bedanya Props vs State?
- [ ] Kapan useEffect dijalankan?
- [ ] Bedanya export default vs named export?

Jika semua ✔️ → Lanjut ke langkah 2

---

## 👀 LANGKAH 2: LIHAT KODE DENGAN KOMENTAR (20 menit)

### ✅ OPEN FILE:

Di VS Code, buka: `KOMENTAR_HALAMAN_INDEX.tsx`

### 🔍 BACA CARA INI:

**Jangan copy-paste! BACA dan PAHAMI:**

1. **Mulai dari atas:**
   - Baca import section
   - Pahami setiap import apa gunanya

2. **Lalu state management:**
   - Lihat useState([])
   - Pahami apa movieList gunanya

3. **Lalu getData function:**
   - Lihat axios.get()
   - Pahami alurnya step by step
   - Lihat setMovielist()

4. **Lalu useEffect:**
   - Lihat dependency array []
   - Pahami kenapa hanya 1x

5. **Terakhir JSX:**
   - Lihat .map() looping
   - Pahami gimana data ditampilkan

### 💡 SAAT MEMBACA:

- Henti di setiap komentar PENTING (dengan emoji)
- Baca komentar lebih teliti dari kodenya
- Paham sebelum lanjut ke baris berikutnya

### 🔗 LIHAT KODE ASLI:

Setelah baca commented version, buka file asli:

1. Di VS Code: `src/pages/index.tsx`
2. Compare dengan versi yang dikomentari
3. Pahami code tanpa komentar

### ✔️ CEK PEMAHAMAN:

Setelah baca, bisa jawab:

- [ ] Kenapa perlu useState?
- [ ] Apa yang axios.get() lakukan?
- [ ] Kapan getData() dipanggil?
- [ ] Kenapa movieList berubah?
- [ ] Bagaimana film ditampilkan?

Jika semua ✔️ → Lanjut ke langkah 3

---

## 📍 LANGKAH 3: PAHAMI DATA FLOW (15 menit)

### ✅ OPEN FILE:

`FLOWCHART_DATA_FLOW.md`

### 🎯 FOKUS PADA:

1. **Flow 1:** Halaman utama
   - Trace dari user buka halaman sampai lihat film
   - Pahami setiap step

2. **Flow 2:** User klik film
   - Trace dari user klik sampai halaman detail
   - Pahami navigasi

### 📊 BACA CARA INI:

- Baca flow step by step
- Bayangkan prosesnya di kepala
- Trace dengan jari ikuti arrow
- Dokumentasikan di catatan Anda

### 💻 BONUS: LIHAT DI PROYEK

Setelah baca flowchart:

1. Buka browser ke `http://localhost:3000`
2. Buka browser console (F12 > Console)
3. Lihat console.log output
4. Trace alurnya sambil lihat flow diagram

### ✔️ CEK PEMAHAMAN:

- [ ] Bisa trace alur dari start sampai render?
- [ ] Paham kapan API dipanggil?
- [ ] Paham bagaimana state update?
- [ ] Paham bagaimana UI berubah?

Jika semua ✔️ → Lanjut ke langkah 4

---

## 🏗️ LANGKAH 4: BUAT COMPONENT SENDIRI (20 menit)

### ✅ OPEN FILE:

`GUIDE_MEMBUAT_COMPONENTS.md`

### 🎯 TASK: BUAT MovieCard COMPONENT

**Ikuti panduan di file tersebut:**

1. **Buat file baru:**

   ```
   src/components/MovieCard.tsx
   ```

2. **Copy code template dari guide:**
   - Ambil dari bagian "Contoh: MovieCard"
   - Jangan modifikasi, type ulang sambil pahami

3. **Test import di index.tsx:**

   ```jsx
   import { MovieCard } from "@/components/MovieCard";
   ```

4. **Ganti kode lama dengan component baru:**
   - Cari bagian `.map((movie) => ...)`
   - Ganti dengan `<MovieCard key={movie.id} movie={movie} onClick={...} />`

5. **Test di browser:**
   - Lihat apakah masih work
   - Lakukan hot reload (usually auto)
   - Klik film, lihat apakah navigate ke detail

### 💡 TIPS:

- **Jangan takut error** - itu normal
- Cek console untuk error messages
- Cek yang mana missing: import? syntax? type?
- Google error message jika bingung

### ✔️ CEK PEMAHAMAN:

- [ ] Bisa buat file component baru?
- [ ] Bisa import & gunakan component?
- [ ] Paham props yang diterima?
- [ ] Bisla named export & import?

Jika semua ✔️ → Lanjut ke langkah 5

---

## ❓ LANGKAH 5: BACA FAQ (Optional, tapi Recommended - 20 menit)

### ✅ OPEN FILE:

`FAQ_PERTANYAAN_UMUM.md`

### 🎯 BACA YANG RELEVAN:

**Prioritas tinggi:**

- Q1: Mengapa useState?
- Q2: Alur fetch data
- Q3: Kapan await?
- Q6: Kenapa key?

**Baca sesuai kebutuhan:**

- Kalau bingung import/export → Q5
- Kalau bingung navigasi → Q4
- Kalau error → Q7

### 💡 TIPS:

- Jangan baca semuanya sekaligus
- Baca sesuai pertanyaan yang Anda punya
- Bookmark file ini - sering perlu reference

---

## 📋 LANGKAH 6: SETUP QUICK REFERENCE (2 menit)

### ✅ BOOKMARK FILE:

`QUICK_REFERENCE.md`

Ini adalah cheatsheet saat coding. Setup sekarang:

1. **Di VS Code:**
   - Buka file `QUICK_REFERENCE.md`
   - Pin file ini (right-click tab > Pin)

2. **Buka split panel:**
   - Code di sebelah kiri
   - Cheatsheet di sebelah kanan
   - Mudah diakses

---

## 🎓 LANGKAH 7: PRAKTIK LEBIH LANJUT (30 menit+)

### TASK 1: Buat Header Component

Berdasarkan guide, buat component ini:

```jsx
// components/Header.tsx
export function Header({ title, subtitle }) {
  return (
    <header>
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
    </header>
  );
}
```

### TASK 2: Gunakan di index.tsx

```jsx
import { Header } from "@/components/Header";

export default function Home() {
  return (
    <>
      <Header title="Your Recent Movies" />
      {/* ... sisanya ... */}
    </>
  );
}
```

### TASK 3: Test

- Lihat apakah styling berubah? (tidak, pindah logic saja)
- Klik film, apakah masih work?

### TASK 4: Buat Lebih Banyak

- Coba buat: LoadingSpinner component
- Coba buat: GenreTag component
- Coba guna di pages

---

## ⚡ LANGKAH 8: DEBUG & EXPERIMENT (20 menit)

### EXP 1: Tambah Console Log

```jsx
const getData = async () => {
  console.log('1. Starting fetch');
  const res = await axios.get(...);
  console.log('2. Got response:', res.data);
  setMovielist(res.data.titles);
  console.log('3. State updated');
};
```

Lihat output di console, trace alurnya.

### EXP 2: Modifikasi Slice

Ganti `slice(0, 6)` dengan `slice(0, 3)` atau `slice(0, 12)`.
Lihat hasilnya, paham atau tidak?

### EXP 3: Tambah Logging di render

```jsx
console.log("Rendering with", movieList.length, "movies");
```

Lihat berapa kali di-log, kapan di-log.

### EXP 4: Remove useEffect Default

```jsx
// Coba remove dependency array []
useEffect(() => {
  getData();
});
// ⚠️ INI AKAN INFINITE LOOP!
// Ctrl+C di terminal untuk stop
// Buka kembali dependency array []
```

Pahami kenapa infinite loop?

---

## ✅ CHECKLIST COMPLETION

Saat Anda sampai sini, pastikan:

- [ ] Sudah baca PENJELASAN_REACT.md
- [ ] Sudah baca KOMENTAR_HALAMAN_INDEX.tsx
- [ ] Sudah lihat FLOWCHART_DATA_FLOW.md
- [ ] Sudah buat MovieCard component
- [ ] Sudah test MovieCard di browser
- [ ] Paham alur data
- [ ] Paham useState & useEffect
- [ ] Paham props & state
- [ ] Paham export/import
- [ ] Sudah bookmark QUICK_REFERENCE.md

Saat semua ✅ = **Anda sudah siap React!** 🎉

---

## 🎯 GOAL JANGKA PENDEK

### Hari 1: Learning

- [ ] Baca semua dokumentasi teori
- [ ] Pahami alur proyek
- [ ] Understand code yang ada

### Hari 2: Understanding

- [ ] Baca kode dengan komentar
- [ ] Eksperimen dengan code
- [ ] Debug section di FAQ

### Hari 3: Practice

- [ ] Buat MovieCard component
- [ ] Buat Header component
- [ ] Buat LoadingSpinner component

### Hari 4+: Mastery

- [ ] Add error handling
- [ ] Add loading state
- [ ] Create custom hooks
- [ ] Improve UI/styling
- [ ] Add new features

---

## 📊 TIMELINE

| Hari | Focus        | Time   | Files               |
| ---- | ------------ | ------ | ------------------- |
| 1    | Teori        | 1 jam  | PENJELASAN_REACT.md |
| 2    | Code Reading | 1 jam  | KOMENTAR\_\*.tsx    |
| 3    | Visual       | 30 min | FLOWCHART\_\*.md    |
| 4    | Praktik      | 1 jam  | GUIDE\_\*.md        |
| 5+   | Mastery      | 2+ jam | Build features      |

**Jangan terburu!** Paham > cepat selesai

---

## 🆘 JIKA STUCK

### Jika tidak mengerti konsep:

1. Baca ulang analogi di PENJELASAN_REACT.md
2. Lihat visual di FLOWCHART_DATA_FLOW.md
3. Cari di FAQ_PERTANYAAN_UMUM.md

### Jika tidak mengerti kode:

1. Baca baris per baris komentar
2. Lihat comment di kode asli
3. Google error message
4. Trace di console

### Jika bingung next step:

1. Check checklist di langkah mana Anda
2. Review file yang relevan
3. Baca README_DOKUMENTASI.md untuk guidance

### Jika error saat membuat component:

1. Cek import path benar
2. Cek export ada
3. Cek TypeScript interface
4. Console log untuk debug
5. Lihat Q7 di FAQ untuk debug tips

---

## 💡 PRO TIPS

1. **Don't just read, DO!**
   - Copy code
   - Modify
   - Run
   - Observe
   - Understand

2. **Take notes**
   - Catat di paper/laptop
   - Reinforce learning
   - Reference nanti

3. **Don't memorize**
   - Fokus pada CONCEPT
   - Details bisa di-Google
   - Understanding > memorization

4. **Experiment banyak**
   - Coba modifikasi code
   - Lihat apa yang berubah
   - Belajar dari error

5. **Help others**
   - Jelaskan konsep ke teman
   - Ini cara terbaik untuk pahami
   - Teaching is learning

---

## 📞 RESOURCES

**Di folder proyek Anda:**

- `README_DOKUMENTASI.md` - Master index
- `PENJELASAN_REACT.md` - Dasar teori
- `KOMENTAR_HALAMAN_INDEX.tsx` - Code 1
- `KOMENTAR_HALAMAN_DETAILS.tsx` - Code 2
- `FLOWCHART_DATA_FLOW.md` - Visual
- `GUIDE_MEMBUAT_COMPONENTS.md` - Praktik
- `FAQ_PERTANYAAN_UMUM.md` - Q&A
- `QUICK_REFERENCE.md` - Cheatsheet

**Online references:**

- [React Official Docs](https://react.dev)
- [Next.js Docs](https://nextjs.org/docs)
- [MDN Web Docs](https://developer.mozilla.org)

---

## 🎉 SELESAI!

Anda sekarang tahu:
✅ Apa itu React
✅ Bagaimana React bekerja
✅ Bagaimana proyek Anda bekerja
✅ Cara debugging
✅ Cara membuat components
✅ Cara membaca React code

**Yang tinggal? PRACTICE & BUILD! 🚀**

---

### 👉 MULAI SEKARANG!

**Buka file:** `PENJELASAN_REACT.md`

**Happy Learning! 😊**
