# 🔄 DATA FLOW DIAGRAM - Proyek Movie Anda

---

## FLOW 1: Halaman Utama (index.tsx) - Dari Mana Data Berasal?

```
USER MEMBUKA http://localhost:3000/
         ↓
1️⃣ Component Home di-render (pertama kali)
         ↓
2️⃣ React merender JSX (tampilkan div kosong dulu)
         ↓
3️⃣ useEffect dijalankan (karena component mounting)
         ↓
4️⃣ getData() dipanggil
         ↓
5️⃣ axios.get("https://api.imdbapi.dev/titles")
         ↓
   🌐 REQUEST ke server IMDB (external service)
   ┌──────────────────────────────┐
   │  IMDB SERVER                 │
   │  (External API)              │
   │  Alamat: api.imdbapi.dev     │
   └──────────────────────────────┘
         ↓
   ⏳ Tunggu response (bisa 1-5 detik)
         ↓
6️⃣ Response tiba:
   {
     titles: [
       { id: "tt001", primaryTitle: "Inception", primaryImage: {...} },
       { id: "tt002", primaryTitle: "Interstellar", primaryImage: {...} },
       ...
     ]
   }
         ↓
7️⃣ setMovielist(res.data.titles) dipanggil
         ↓
   📊 STATE BERUBAH!
   movieList = [film1, film2, film3, ...]
         ↓
8️⃣ React OTOMATIS re-render (menggambar ulang UI)
         ↓
9️⃣ Tampilkan 6 film di grid
         ↓
   ✅ User melihat halaman dengan film-film
```

---

## FLOW 2: User Klik Film -> Navigate ke Detail Page

```
USER KLIK SALAH SATU FILM CARD
         ↓
onClick={() => router.push(`/details/${movie.id}`)}
         ↓
Contoh: onClick={() => router.push(`/details/tt001`)}
         ↓
Browser navigate ke: http://localhost:3000/details/tt001
         ↓
1️⃣ File pages/details/[id].tsx di-load
         ↓
2️⃣ Component movidetail di-render
         ↓
3️⃣ Next.js parse URL
   - [id] = tt001
   - router.query.id = "tt001"
         ↓
4️⃣ useEffect dijalankan (ada dependency: router.query.id)
         ↓
5️⃣ Check: if (router.query.id) → TRUE
         ↓
6️⃣ getDetailData() dipanggil
         ↓
7️⃣ axios.get(`https://api.imdbapi.dev/titles/tt001`)
         ↓
   🌐 REQUEST ke IMDB API dengan ID tertentu
         ↓
8️⃣ Response tiba (detail lengkap film):
   {
     primaryTitle: "Inception",
     plot: "Ando menyelam ke dalam mimpi orang lain...",
     genres: ["Action", "Sci-Fi", "Thriller"],
     primaryImage: { url: "..." },
     stars: [
       { displayName: "Leonardo DiCaprio", primaryImage: {...} },
       { displayName: "Marion Cotillard", primaryImage: {...} },
       ...
     ]
   }
         ↓
9️⃣ setMovieDetail(res.data) dipanggil
         ↓
   📊 STATE BERUBAH!
   movieDetail = { title, plot, genres, stars, ... }
         ↓
🔟 React OTOMATIS re-render
         ↓
1️⃣1️⃣ Tampilkan detail lengkap film:
   - Poster kiri
   - Judul, plot, genre, aktor di kanan
         ↓
   ✅ User melihat halaman detail
```

---

## FLOW 3: Alur Export & Import

```
📁 PROYEK STRUKTUR:

src/
├── components/
│   └── MovieCard.tsx    ← File ini DEFINE component MovieCard
│                          export function MovieCard() { ... }
│
└── pages/
    └── index.tsx        ← File ini GUNAKAN component MovieCard
                           import { MovieCard } from '@/components/MovieCard'
                           <MovieCard movie={m} onClick={...} />

FLOW:

MovieCard.tsx:
┌─────────────────────────────────────┐
│ export function MovieCard() {        │
│   return <div>...</div>;             │
│ }                                   │
└──────────┬──────────────────────────┘
           │
        EXPORT
        (Membuat public)
           │
           ▼
index.tsx:
┌─────────────────────────────────────┐
│ import { MovieCard } from '...'     │
│          ↑                          │
│       IMPORT                        │
│    (Ambil yang di-export)           │
│                                     │
│ <MovieCard movie={m} />             │
│        ↑                            │
│      GUNAKAN                        │
│    (Pakai component)                │
└─────────────────────────────────────┘
```

---

## FLOW 4: State Management & Re-rendering

```
SEBELUM setState dipanggil:
┌──────────────────────────────┐
│ const [count, setCount] = 0  │
│ Tampilan: Anda klik 0 kali    │
└──────────────────────────────┘

USER KLIK TOMBOL:
         ↓
onClick event dijalankan
         ↓
setCount(count + 1) dipanggil
         ↓
STATE BERUBAH: count = 1
         ↓
⚡ REACT MENDETEKSI PERUBAHAN STATE
         ↓
🔄 COMPONENT RE-RENDER (ulang render)
         ↓
SETELAH re-render:
┌──────────────────────────────┐
│ const [count, setCount] = 1  │
│ Tampilan: Anda klik 1 kali    │◄─ BERUBAH!
└──────────────────────────────┘

KLIK LAGI:
         ↓
setCount(1 + 1) → count = 2
         ↓
🔄 RE-RENDER LAGI
         ↓
Tampilan: Anda klik 2 kali
```

---

## FLOW 5: Props Flow (Parent -> Child)

```
PARENT COMPONENT (Halaman Index)
┌────────────────────────────────────────┐
│ const [movieList] = [film1, film2...]  │
│                                        │
│ <MovieList movies={movieList} />   ◄─ Props dikirim
│              ↑                         │
│           PROPS                        │
└─┬──────────────────────────────────────┘
  │
  │ PROPS FLOW
  │ (Data mengalir dari parent ke child)
  │
  ▼
CHILD COMPONENT (MovieList)
┌────────────────────────────────────────┐
│ function MovieList({ movies }) { ◄─ Props diterima
│   return (                          │
│     <div>                           │
│       {movies.map(m => (       ◄── Gunakan di sini
│         <MovieCard movie={m} />     │
│       ))}                           │
│     </div>                          │
│   );                                │
│ }                                   │
└────────────────────────────────────────┘

✅ PROPS FLOW: Parent -> Child (One Way)
❌ Tidak bisa: Child mengubah props parent
   (Props read-only, tidak bisa diubah)

Jika child ingin ubah data, harus:
- Panggil function yang dikirim parent via props
- Atau gunakan state management (Redux, Context API)
```

---

## FLOW 6: useEffect Dependency Array

```
CASE 1: Dependency kosong []
┌─────────────────────────────────┐
│ useEffect(() => {               │
│   console.log('Hello');         │
│ }, []);  ◄─ Kosong              │
└─────────────────────────────────┘

Kapan dijalankan?
- ✅ Saat component pertama kali mount (1x)
- ❌ Saat state berubah
- ❌ Saat props berubah
- ❌ Saat component re-render

Gunakan untuk: Fetch data saat halaman dibuka, init socket, dll


CASE 2: Dependency dengan value [router.query.id]
┌─────────────────────────────┐
│ useEffect(() => {           │
│   fetch data...             │
│ }, [router.query.id]);      │
└─────────────────────────────┘

Kapan dijalankan?
- ✅ Saat component pertama kali mount
- ✅ Setiap kali router.query.id BERUBAH!
- ❌ Saat state/props lain berubah

Contoh:
  mount → fetch (tt001)
  user navigate ke film2 → router.query.id berubah ke (tt002) → fetch lagi
  user navigate ke film3 → router.query.id berubah ke (tt003) → fetch lagi


CASE 3: Tidak ada dependency array
┌─────────────────────────────┐
│ useEffect(() => {           │
│   dispatch('data')          │
│ });  ◄─ Tanpa array         │
└─────────────────────────────┘

Kapan dijalankan?
- ✅ Saat component pertama kali mount
- ✅ Setiap kali component RE-RENDER!

⚠️ BAHAYA! Bisa infinite loop!
  setState → re-render → useEffect → setState → re-render → ...
```

---

## FLOW 7: API Request Lifecycle

```
SEQUEN WAKTU SAAT FETCH DATA:

⏱️ T=0ms:
User klik tombol / page load
useEffect dijalankan
axios.get(url) dimulai

⏱️ T=100ms:
Request dikirim ke server
Browser menunggu...

⏱️ T=500ms:
Server process request
Browser masih menunggu...

⏱️ T=1000ms (1 detik):
Response dikirim kembali dari server
Response JSON di-parse

⏱️ T=1001ms:
setMovieDetail(data) dipanggil
State berubah
Component re-render

⏱️ T=1002ms:
User melihat data di layar


CODE REPRESENTATION:

const getData = async () => {
  // T=0ms: Mulai fetch
  const res = await axios.get(url);
  // ⬆️ Tunggu sampai response tiba (bisa 0.5s-5s)
  // AT menunggu sampai sini baru lanjut ke baris berikutnya

  // T=1001ms: Response sudah tiba
  setMovieDetail(res.data);
  // ⬆️ Update state
};
```

---

## CHEAT SHEET: QUICK REFERENCE

### State Flow

```
Component A (State)
    ├─ Props → Component B
    │   ├─ Props → Component C
    │   └─ Props → Component D
    └─ Props → Component E
```

### Data Flow

```
API → axios.get() → Response → setState() → State Update → Re-render → UI Change
```

### Effect Dependencies

```
[]                    = Jalankan 1x di mount
[dependency]         = Jalankan saat dependency berubah
[dep1, dep2...]      = Jalankan saat ada dependency yang berubah
tanpa array          = Jalankan setiap re-render (BAHAYA!)
```

### Import/Export Patterns

```
Component A (EXPORT)
    ↓
Pasar Publik (dapat diakses)
    ↓
Component B (IMPORT)
    ↓
Gunakan di Component B
```

---

## 📺 VISUALISASI COMPONENT TREE

```
App (index.tsx)
├── Header
├── MovieList
│   ├── MovieCard (movie1)
│   ├── MovieCard (movie2)
│   ├── MovieCard (movie3)
│   └── MovieCard (movie4)
└── Footer

Saat user klik MovieCard → navigate ke /details/[id]
                              ↓
                        DetailPage ([id].tsx)
                        ├── Header
                        ├── MovieDetail
                        │   ├── Image
                        │   ├── Title
                        │   ├── Plot
                        │   ├── Genres
                        │   │   ├── GenreTag
                        │   │   ├── GenreTag
                        │   │   └── GenreTag
                        │   └── Actors
                        │       ├── ActorCard
                        │       ├── ActorCard
                        │       └── ActorCard
                        └── Footer
```

---

## 📊 STATE VS PROPS

```
┌──────────────────────┬──────────────────────┐
│       STATE          │       PROPS          │
├──────────────────────┼──────────────────────┤
│ Milik component      │ Dari parent          │
│ Bisa berubah         │ Read-only            │
│ Gunakan setState()   │ Tidak bisa diubah    │
│ Menyebabkan rerender │ Menyebabkan rerender │
│ Local data           │ Global (parent->c)   │
│ Contoh: movieList    │ Contoh: className    │
└──────────────────────┴──────────────────────┘
```

---

**Semoga diagram ini membantu pemahaman Anda! 🎉**
