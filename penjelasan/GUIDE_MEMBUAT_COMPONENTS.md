# 🧩 GUIDE: MEMBUAT DAN MENGGUNAKAN COMPONENTS

---

## MASALAH DI PROYEK ANDA SAAT INI

Folder `src/components/` masih kosong! 

Tapi perhatikan kode di `index.tsx`:

```jsx
{movieList.slice(0, 6).map((movie: any) => (
  <div
    onClick={() => router.push(`/details/${movie.id}`)}
    className="flex w-[100px] shrink-0 cursor-pointer flex-col items-center gap-y-2 transition-transform hover:scale-110"
  >
    <Image src={movie.primaryImage.url} ... />
    <p>{movie.primaryTitle}</p>
  </div>
))}
```

**Masalah:** 
- Kode untuk satu film card terlalu panjang dan kompleks
- Jika halaman lain perlu tampilkan film card, harus copy-paste kode ini
- Jika ada bug, harus fix di banyak tempat
- Bad practice! 😞

**Solusi:** Buat Component `MovieCard` yang reusable!

---

## ✅ SOLUSI: EXTRACT KE COMPONENT

### LANGKAH 1: Buat File Component

**Location:** `src/components/MovieCard.tsx`

```jsx
/**
 * MovieCard Component
 * 
 * Fungsi: Tampilkan satu kartu film dengan gambar dan judul
 * 
 * Props yang diterima:
 * - movie: Object film (berisi id, primaryImage, primaryTitle)
 * - onClick: Function yang dipanggil saat kartu di-klik
 * 
 * Analogi: Ini seperti mesin pembuat kartu. 
 * Setiap kali diberi input (props), keluar kartu film.
 */

import Image from "next/image";

// INTERFACE = Type definition untuk movie object
// Ini dokumentasi: apa aja field yang ada di movie?
interface Movie {
  id: string;
  primaryImage: {
    url: string;
  };
  primaryTitle: string;
}

// INTERFACE untuk props
interface MovieCardProps {
  movie: Movie;
  onClick: () => void;  // Function tanpa return value
}

/**
 * Component Definition
 * Nama convention: PascalCase (MovieCard bukan moviecard)
 */
export function MovieCard({ movie, onClick }: MovieCardProps) {
  // ⬆️ Destructure props langsung di parameter
  
  return (
    <div
      onClick={onClick}
      className="flex w-[100px] shrink-0 cursor-pointer flex-col items-center gap-y-2 transition-transform hover:scale-110"
    >
      <div className="relative h-[200px] w-full overflow-hidden rounded-lg">
        <Image
          src={movie.primaryImage.url}
          alt={movie.primaryTitle}
          fill
          sizes="200px"
          className="object-cover"
        />
      </div>
      <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
        {movie.primaryTitle}
      </p>
    </div>
  );
}

// NAMED EXPORT ✅
// Bisa di-import dengan: import { MovieCard } from '@/components/MovieCard'
```

---

### LANGKAH 2: Gunakan Component di Halaman

**File:** `src/pages/index.tsx`

**SEBELUM (tanpa component):**
```jsx
{movieList.slice(0, 6).map((movie: any) => (
  <div onClick={() => router.push(`/details/${movie.id}`)} ...>
    <Image ... />
    <p>{movie.primaryTitle}</p>
  </div>
))}
```

**SESUDAH (dengan component):**
```jsx
// 1. IMPORT component
import { MovieCard } from "@/components/MovieCard";

export default function Home() {
  const [movieList, setMovielist] = useState([]);
  const router = useRouter();
  
  // ... getData dan useEffect ...

  return (
    <div>
      <div className="flex flex-row gap-x-4">
        {movieList.slice(0, 6).map((movie) => (
          // 2. GUNAKAN component - jauh lebih clean!
          <MovieCard
            key={movie.id}
            movie={movie}
            onClick={() => router.push(`/details/${movie.id}`)}
          />
        ))}
      </div>
    </div>
  );
}
```

**KEUNTUNGAN:**
✅ Kode lebih clean dan readable
✅ Logic dipusat di satu tempat
✅ Reusable di halaman lain
✅ Mudah di-test
✅ Mudah di-maintain

---

## 📚 CONTOH COMPONENTS LAINNYA

### Component 1: Header

```jsx
// src/components/Header.tsx

interface HeaderProps {
  title: string;
  subtitle?: string;  // Optional (bisa tidak diberikan)
}

export function Header({ title, subtitle }: HeaderProps) {
  return (
    <header className="flex flex-col gap-y-2">
      <h1 className="text-3xl text-white">{title}</h1>
      {subtitle && <p className="text-gray-400">{subtitle}</p>}
      {/* ⬆️ {subtitle && <p>} = conditional render
           Hanya tampilkan jika subtitle ada */}
    </header>
  );
}

// Penggunaan:
// <Header title="My Movies" subtitle="Your favorites" />
// <Header title="Profile" />  ← subtitle optional
```

### Component 2: Loading Spinner

```jsx
// src/components/LoadingSpinner.tsx

interface LoadingSpinnerProps {
  size?: "small" | "medium" | "large";
}

export function LoadingSpinner({ size = "medium" }: LoadingSpinnerProps) {
  const sizeClass = {
    small: "w-4 h-4",
    medium: "w-8 h-8",
    large: "w-12 h-12",
  };

  return (
    <div className={`animate-spin ${sizeClass[size]}`}>
      <div className="border-2 border-gray-300 border-t-blue-500 rounded-full w-full h-full" />
    </div>
  );
}

// Penggunaan:
// <LoadingSpinner />
// <LoadingSpinner size="large" />
```

### Component 3: Movie Genre Tag

```jsx
// src/components/GenreTag.tsx

interface GenreTagProps {
  genre: string;
  onDelete?: () => void;
}

export function GenreTag({ genre, onDelete }: GenreTagProps) {
  return (
    <p 
      className="border border-green-300 rounded-full text-sm px-2 py-1 text-green-300 inline-flex items-center gap-x-2"
    >
      {genre}
      {onDelete && (
        <button onClick={onDelete} className="ml-1">✕</button>
      )}
    </p>
  );
}

// Penggunaan:
// <GenreTag genre="Action" />
// <GenreTag genre="Drama" onDelete={() => console.log('deleted')} />
```

---

## 🔄 ADVANCED: REUSABLE LIST COMPONENT

```jsx
// src/components/MovieList.tsx

import { MovieCard } from "./MovieCard";

interface Movie {
  id: string;
  primaryTitle: string;
  primaryImage: { url: string };
}

interface MovieListProps {
  movies: Movie[];
  onMovieClick: (movieId: string) => void;
  limit?: number;
}

export function MovieList({ movies, onMovieClick, limit = 6 }: MovieListProps) {
  return (
    <div className="flex flex-row gap-x-4">
      {movies.slice(0, limit).map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onClick={() => onMovieClick(movie.id)}
        />
      ))}
    </div>
  );
}

// Penggunaan di halaman:
// <MovieList 
//   movies={movieList} 
//   onMovieClick={(id) => router.push(`/details/${id}`)}
//   limit={10}
// />
```

---

## 📥📤 RECAP: IMPORT & EXPORT PATTERNS

### Pattern 1: Single Named Export
```jsx
// components/Button.tsx
export function Button() { ... }

// Penggunaan:
import { Button } from '@/components/Button';
```

### Pattern 2: Multiple Named Exports
```jsx
// components/Forms.tsx
export function TextInput() { ... }
export function SelectInput() { ... }
export function Checkbox() { ... }

// Penggunaan:
import { TextInput, SelectInput, Checkbox } from '@/components/Forms';
```

### Pattern 3: Default Export (Jarang untuk components)
```jsx
// pages/index.tsx
export default function Home() { ... }

// Penggunaan:
import Home from '@/pages/index';  // Tanpa curly braces
```

### Pattern 4: Mixed Exports
```jsx
// components/Modal.tsx
export function Modal() { ... }  // Named export
export function useModal() { ... }  // Hook
export default Modal;  // Default export (sama dengan function di atas)

// Penggunaan:
import Modal, { useModal } from '@/components/Modal';
```

---

## ⚠️ COMMON MISTAKES

### ❌ MISTAKE 1: Kebanyakan Props
```jsx
// BAD - terlalu banyak props
function MovieCard({ 
  movie, 
  onClickCard, 
  onMouseEnter,
  onMouseLeave,
  isDarkMode,
  cardWidth,
  cardHeight,
  imageSize,
  ... 20 props lagi
}) { ... }

// GOOD - minimal props
function MovieCard({ 
  movie, 
  onClick 
}) { ... }
```

### ❌ MISTAKE 2: Kotak yang Terlalu Besar
```jsx
// BAD - component melakukan banyak hal
function MovieDetail() {
  // - fetch data
  // - validate input
  // - handle authentication
  // - format data
  // - render UI
}

// GOOD - separation of concerns
// 1. Hook untuk fetch
// useMovieDetail(id) { fetch, validate, return data }
// 
// 2. Component hanya untuk render
function MovieDetail({ movie, onUpdate }) { return UI }
```

### ❌ MISTAKE 3: Component Name yang Ambiguous
```jsx
// BAD
function Card() { ... }  // Card apa? Card film? Card profil?

// GOOD
function MovieCard() { ... }
function ProfileCard() { ... }
function UserCard() { ... }
```

---

## ✅ BEST PRACTICES

### 1. Gunakan TypeScript untuk Props
```jsx
interface Props {
  // ... type definitions
}

export function MyComponent({ ... }: Props) {
  // Component akan error jika props salah
}
```

### 2. Provide Default Props
```jsx
interface ButtonProps {
  label: string;
  variant?: "primary" | "secondary";  // Optional
  disabled?: boolean;
}

export function Button({ 
  label, 
  variant = "primary",  // Default value
  disabled = false
}: ButtonProps) {
  // ...
}
```

### 3. Gunakan Meaningful Names
```jsx
// BAD
const API = "https://api.imdbapi.dev";

// GOOD
const IMDB_API_BASE_URL = "https://api.imdbapi.dev";
```

### 4. Extract Complex Logic ke Custom Hooks
```jsx
// hooks/useMovies.ts
export function useMovies(limit?: number) {
  const [movies, setMovies] = useState([]);
  
  useEffect(() => {
    // fetch logic di sini
  }, []);
  
  return { movies };
}

// components/MovieList.tsx
import { useMovies } from '@/hooks/useMovies';

export function MovieList() {
  const { movies } = useMovies(6);  // Clean!
  return <div>{...}</div>;
}
```

---

## 🎯 FOLDER STRUCTURE YANG BAGUS

```
src/
├── components/              ← Reusable UI components
│   ├── MovieCard.tsx
│   ├── MovieList.tsx
│   ├── Header.tsx
│   ├── LoadingSpinner.tsx
│   └── GenreTag.tsx
│
├── hooks/                   ← Custom React hooks
│   ├── useMovies.ts
│   ├── useMovieDetail.ts
│   └── useAuth.ts
│
├── helpers/                 ← Utility functions
│   ├── api.ts               ← API calls
│   ├── formatters.ts        ← Format data
│   └── validators.ts        ← Validation logic
│
├── pages/                   ← Route pages
│   ├── index.tsx
│   ├── profile.tsx
│   ├── details/
│   │   └── [id].tsx
│   └── api/
│       └── hello.ts
│
├── styles/                  ← Global styles
│   └── globals.css
│
└── types/                   ← TypeScript types (OPSIONAL)
    └── movie.ts
```

---

## 📚 KESIMPULAN

✅ **Component** = Blok LEGO yang dapat digunakan ulang
✅ **Props** = Data dari parent ke child
✅ **State** = Data yang bisa berubah
✅ **Export** = Buat component public
✅ **Import** = Gunakan component dari file lain
✅ **Reusability** = Buat component minimal & focused

Next step untuk proyek Anda:
1. Buat `MovieCard` component
2. Buat `MovieList` component
3. Extract `Header` component
4. Buat `useMovies` custom hook untuk fetch logic
