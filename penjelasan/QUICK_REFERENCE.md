# ⚡ REACT QUICK REFERENCE - ONE PAGE CHEATSHEET

## 🎯 KONSEP CORE REACT

### 1. COMPONENT = Function that Returns JSX

```jsx
function MovieCard({ movie, onClick }) {
  return (
    <div onClick={onClick}>
      <img src={movie.image} />
      <p>{movie.title}</p>
    </div>
  );
}
```

### 2. Props = Data dari Parent ke Child (Read-Only)

```jsx
// Parent
<MovieCard movie={filmData} onClick={handleClick} />

// Child menerima
function MovieCard({ movie, onClick }) { ... }
```

### 3. State = Data yang Bisa Berubah

```jsx
const [movies, setMovies] = useState([]);
setMovies([...]);  // ← Trigger re-render
```

### 4. useEffect = Jalankan Code saat Mount atau Dependency Berubah

```jsx
useEffect(() => {
  // Jalankan ini
}, [dependency]); // ← dependency array
```

### 5. Export/Import = Share Code antar File

```jsx
// File A
export function Button() {
  return <button>Click</button>;
}

// File B
import { Button } from "./components/Button";
<Button />;
```

---

## 📊 DEPENDENCY ARRAY PATTERNS

```jsx
// Hanya saat mount (1x)
useEffect(() => { ... }, [])

// Setiap render (HINDARI)
useEffect(() => { ... })

// Saat dependency berubah
useEffect(() => { ... }, [dependency])

// Multiple dependencies
useEffect(() => { ... }, [dep1, dep2])
```

---

## 🔄 DATA FLOW DIAGRAM

```
User Input
    ↓
Event Handler
    ↓
setState()
    ↓
State Berubah
    ↓
React Re-Render
    ↓
UI Update
    ↓
User Lihat Perubahan
```

---

## 📁 PROYEK ANDA STRUKTUR

```
pages/
├── index.tsx         ← Halaman utama (fetch 6 film)
├── profile.tsx       ← Halaman profile
├── details/
│   └── [id].tsx      ← Detail film (fetch by ID)
└── api/
    └── hello.ts      ← Backend route
```

---

## 🔗 ALUR PROYEK ANDA

### Halaman Utama (index.tsx)

```
1. Component mount
2. useEffect → getData()
3. axios.get() → IMDB API
4. Response → setMovielist()
5. Re-render dengan 6 film
6. User klik film → router.push(/details/ID)
```

### Halaman Detail (details/[id].tsx)

```
1. URL: /details/tt001
2. router.query.id = "tt001"
3. useEffect detect router.query.id → getDetailData()
4. axios.get(/tt001) → fetch detail
5. setMovieDetail() → update state
6. Re-render dengan detail lengkap
```

---

## ✅ CHECKLIST: SEBELUM RUN CODE

### Component

- [ ] Buat function dengan PascalCase name
- [ ] Return JSX
- [ ] Export default atau named export
- [ ] Pakai TypeScript interface untuk props

### Props & State

- [ ] Props dokumentasikan (interface)
- [ ] useState initialize dengan type
- [ ] State usage jelas dan minimal

### Data Fetching

- [ ] useEffect punya dependency array
- [ ] Pakai async/await atau .then()
- [ ] Handle error dengan try/catch
- [ ] Loading state jika perlu

### Rendering

- [ ] List pakai key yang unik (ID, bukan index)
- [ ] Conditional render jelas
- [ ] Optional chaining untuk nested objects
- [ ] No console warnings

---

## 🛠️ COMMON PATTERNS

### Fetch Data

```jsx
const [data, setData] = useState([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

useEffect(() => {
  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await axios.get(url);
      setData(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  fetchData();
}, []);

return (
  <div>
    {loading && <p>Loading...</p>}
    {error && <p>Error: {error}</p>}
    {data.map((item) => (
      <Item key={item.id} item={item} />
    ))}
  </div>
);
```

### Conditional Render

```jsx
{
  isLoading && <Spinner />;
}
{
  error && <ErrorMessage error={error} />;
}
{
  !isLoading && !error && <Content data={data} />;
}

// OR
{
  data ? <Content data={data} /> : <Loading />;
}

// OR
{
  data && data.length > 0 && <List items={data} />;
}
```

### Form Handling

```jsx
const [formData, setFormData] = useState({ name: "", email: "" });

const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData({ ...formData, [name]: value });
};

<input name="name" value={formData.name} onChange={handleChange} />;
```

### Navigation

```jsx
import { useRouter } from "next/router";

const router = useRouter();
router.push("/profile");
router.push(`/details/${id}`);
```

---

## ⚠️ COMMON MISTAKES

| ❌ SALAH                   | ✅ BENAR                             |
| -------------------------- | ------------------------------------ |
| `useState(data)`           | `useState(initialValue)`             |
| `.map()` tanpa key         | `.map((item) => <div key={item.id}>` |
| `setState` dalam render    | `setState` dalam event/useEffect     |
| `import './file'`          | `import { export } from './file'`    |
| Component hook di function | Hook di top level component          |
| Modify state langsung      | Gunakan setState untuk update        |
| useEffect tanpa dep        | useEffect dengan [] untuk 1x         |
| key={index}                | key={item.id}                        |

---

## 🚀 PERFORMANCE TIPS

```jsx
// ❌ BAD: re-create function setiap render
<Component onClick={() => function()} />

// ✅ GOOD: memoize function
const handleClick = useCallback(() => { ... }, [])
<Component onClick={handleClick} />

// ❌ BAD: inline object
<Component config={{ key: 'value' }} />

// ✅ GOOD: define outside
const config = { key: 'value' }
<Component config={config} />

// ❌ BAD: besar component
function HugePage() { /* 500 lines */ }

// ✅ GOOD: extract sub-components
function Page() {
  return (
    <>
      <Header />
      <Content />
      <Footer />
    </>
  );
}
```

---

## 📚 HOOKS YANG PERLU TAHU

| Hook          | Gunakan Untuk                   |
| ------------- | ------------------------------- |
| `useState`    | Manage state                    |
| `useEffect`   | Side effects (fetch, subscribe) |
| `useContext`  | Global state (Context API)      |
| `useReducer`  | Complex state logic             |
| `useCallback` | Memoize function                |
| `useMemo`     | Memoize value                   |
| `useRef`      | Reference DOM element           |
| `useRouter`   | (Next.js) Navigate routes       |

---

## 🎨 JSX SYNTAX TIPS

```jsx
// String
<p>{text}</p>

// Number
<p>{count}</p>

// Boolean (tidak render)
<p>{isTrue}</p>  // Render apa?

// Array (undefined)
<p>{arr}</p>  // Error!? No, just empty
<p>{arr.map(i => i)}</p>  // Benar!

// Object (error)
<p>{obj}</p>  // Error!
<p>{JSON.stringify(obj)}</p>  // OK

// Conditional
{condition && <Component />}
{condition ? <A /> : <B />}
{condition === 'value' && <Component />}

// Class/Style
<div className="class1 class2">
<div style={{ color: 'red', fontSize: '16px' }}>
```

---

## 🔍 DEBUGGING CHECKLIST

```jsx
// 1. Console log untuk verify value
console.log("data:", data);

// 2. Check error di browser console (F12)
// 3. Check network tab untuk API calls
// 4. Check React DevTools (extension)
// 5. Cek component props/state di DevTools
// 6. Trace useEffect execution

useEffect(() => {
  console.log("useEffect running");
  return () => console.log("cleanup");
}, [dependency]);
```

---

## 📦 IMPORT PATTERNS

```jsx
// Named exports
export function X() { ... }
import { X } from './file';

// Default export
export default function X() { ... }
import X from './file';

// Mixed
export default function X() { ... }
export function Y() { ... }
import X, { Y } from './file';

// Star import (seldom used)
import * as module from './file';
module.X();
```

---

## 🌐 FETCH PATTERNS

```jsx
// Axios (di proyek Anda)
const res = await axios.get(url);
const data = res.data;

// Fetch API (built-in)
const res = await fetch(url);
const data = await res.json();

// Error handling
try {
  const res = await axios.get(url);
} catch (err) {
  console.error(err.message);
}
```

---

## 📋 COMPONENT CHECKLIST

Sebelum ship component:

- [ ] Types/interfaces defined
- [ ] Props documented
- [ ] Default props jika ada optional
- [ ] Error handling
- [ ] Loading state jika async
- [ ] Accessible (keyboard, screen reader)
- [ ] Responsive design
- [ ] No console errors/warnings
- [ ] Tested dengan berbagai input
- [ ] Performance optimized

---

## 🎓 PROGRESSION LEVEL

**Level 0: Novice**

- Paham basic component syntax
- Bisa baca simple component

**Level 1: Beginner**

- Bisa buat simple component
- Paham props & state
- Bisa fetch data dengan useEffect

**Level 2: Intermediate**

- Bisa extract complex component
- Buat custom hooks
- Paham dependency array
- Proper error handling

**Level 3: Advanced**

- Optimize performance
- Paham Context/Redux
- Buat reusable component library
- Testing & debugging confident

**Level 4: Expert**

- Production-ready code
- Mentor orang lain
- Contribute open source
- Paham internals React

---

## 💡 PRO TIPS

1. **Always use key on lists** - prevent bugs
2. **Extract to components early** - reusability
3. **Use TypeScript** - catch errors early
4. **Dependency array jangan lupa** - prevent infinite loop
5. **Optional chaining ?. untuk nested objects** - prevent error
6. **Conditional rendering clear** - readable code
7. **Name components PascalCase** - convention
8. **Destructure props** - cleaner code
9. **Use semantic HTML** - accessibility
10. **Test as you build** - prevent big issues

---

## 📞 WHEN TO ASK FOR HELP

- Stuck > 15 minutes
- Error tidak mengerti
- Tidak tahu next step
- Konsep tidak jelas
- Code tidak bekerja

**Siapkan:**

- Code snippet
- Error message
- Apa yang sudah dicoba
- Expected vs actual result

---

## 🎯 GOAL CHECKLIST

- [ ] Paham apa itu React
- [ ] Paham component, props, state
- [ ] Bisa baca proyek code
- [ ] Bisa buat simple component
- [ ] Bisa fetch data
- [ ] Paham export/import
- [ ] Bisa debug error
- [ ] Paham alur data project
- [ ] Bisa buat reusable components
- [ ] Konfiden menulis React production code

✅ Saat semua checked = Siap React!

---

## 📚 REFERENSI LENGKAP

Lihat file dokumentasi lainnya di folder root:

- `README_DOKUMENTASI.md` - Index semua file
- `PENJELASAN_REACT.md` - Dasar React lengkap
- `KOMENTAR_HALAMAN_INDEX.tsx` - Code dengan komentar
- `KOMENTAR_HALAMAN_DETAILS.tsx` - Detail page explained
- `FLOWCHART_DATA_FLOW.md` - Visual alur data
- `GUIDE_MEMBUAT_COMPONENTS.md` - Praktik membuat components
- `FAQ_PERTANYAAN_UMUM.md` - Q&A lengkap

---

**Save this cheatsheet! Reference saat coding! ⚡**

_Last Updated: April 2025_
