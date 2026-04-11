# Narmadiya Brahmin Samaj — Community Portal

A full-featured React community portal for **Narmadiya Brahmin Samaj**, built with:
- ⚛️ React 18 + React Router v6
- 🎨 Tailwind CSS
- 🔗 Axios for .NET Core API integration
- 📱 Fully Responsive

---

## 📁 Project Structure

```
src/
├── config/
│   └── api.js              ← ALL API endpoints — change BASE_URL here
├── utils/
│   └── apiClient.js        ← Axios instance with auth token handling
├── hooks/
│   └── useAuth.jsx         ← Global auth state (login / signup / logout)
├── components/
│   ├── Navbar.jsx          ← Top navigation + logout button
│   └── ProtectedRoute.jsx  ← Redirects to login if unauthenticated
└── pages/
    ├── LoginPage.jsx       ← Email + Password login
    ├── SignupPage.jsx      ← Full registration form
    ├── HomePage.jsx        ← Event banner slider + Business cards
    ├── DirectoryPage.jsx   ← Searchable member directory
    ├── MahasabhaPage.jsx   ← Mahasabha / Yuva / Mahila cards + team modal
    └── ProfilePage.jsx     ← Photo upload + editable profile fields
```

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Set your API URL
Open `src/config/api.js` and change:
```js
export const BASE_URL = "https://your-api-domain.com/api";
```

### 3. Run the app
```bash
npm start
```

---

## 🔌 Connecting to Your .NET Core API

All API endpoints are defined in **one file**: `src/config/api.js`

### Expected API contracts

#### Auth
| Method | Endpoint | Body / Params |
|--------|----------|---------------|
| POST | `/auth/login` | `{ email, password }` → `{ token, user }` |
| POST | `/auth/register` | `{ firstName, lastName, email, phone, city, profession, password }` → `{ token, user }` |
| GET  | `/auth/me` | Bearer token → `user object` |
| POST | `/auth/logout` | Bearer token |

#### Members / Directory
| Method | Endpoint | Notes |
|--------|----------|-------|
| GET | `/members` | Query params: `name, city, profession, page, pageSize` |
| GET | `/members/{id}` | Single member |
| PUT | `/members/{id}` | Update profile fields |
| POST | `/members/{id}/photo` | `multipart/form-data`, field name: `photo` |

#### Mahasabha
| Method | Endpoint | Notes |
|--------|----------|-------|
| GET | `/mahasabha/{type}` | type = `mahasabha` / `yuva` / `mahila` |

Expected response shape:
```json
{
  "adhyaksh":     [{ "name": "...", "city": "...", "phone": "..." }],
  "upadhyaksh":   [...],
  "mahasachiv":   [...],
  "sachiv":       [...],
  "koshAdhyaksh": [...],
  "sanyuktSachiv":[...],
  "karyasamiti":  [...]
}
```

#### Events & Business
| Method | Endpoint |
|--------|----------|
| GET | `/events/upcoming` |
| GET | `/businesses` |

---

## ✏️ How to Customize Fields

### Add a new field to Signup form
In `src/pages/SignupPage.jsx`, add to `SIGNUP_FIELDS`:
```js
{ id: "gotra", label: "Gotra", type: "text", placeholder: "Kashyap", required: false, half: true },
```

### Add a new search filter in Directory
In `src/pages/DirectoryPage.jsx`, add to `FILTER_FIELDS`:
```js
{ id: "gotra", label: "Gotra", type: "text", placeholder: "Search by gotra…" },
```

### Add a new Mahasabha designation
In `src/pages/MahasabhaPage.jsx`, add to `DESIGNATIONS`:
```js
{ key: "patron", label: "Patron (Sanrakshak)" },
```

### Add a new Profile field
In `src/pages/ProfilePage.jsx`, add to `PROFILE_FIELDS`:
```js
{ id: "gotra", label: "Gotra", type: "text", placeholder: "Kashyap", required: false, half: true },
```

---

## 🎨 Theming

Colors are defined in `tailwind.config.js`:
- **`saffron`** — primary brand color (navigation, buttons)
- **`narmada`** — secondary teal color (accents)
- **`gold`** — accent for gradients
- **`cream`** — page background

Change these to restyle the entire app.

---

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized `build/` folder ready to deploy on any static host or behind your .NET Core server.

---

## 🙏 Narmade Har!
