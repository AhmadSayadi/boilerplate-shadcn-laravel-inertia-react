# Laravel React Admin Panel Boilerplate

Boilerplate admin dashboard menggunakan **Laravel 13 + Inertia.js + React + TypeScript** dengan desain modern berbasis **shadcn/ui**.

## Screenshots

| Login | Daftar Pengguna |
|-------|-----------------|
| ![Login](screenshoot/ss_login.png) | ![Users](screenshoot/ss_daftar_penggunak.png) |

| Daftar Peran | Produk |
|--------------|--------|
| ![Roles](screenshoot/ss_daftar_peran.png) | ![Products](screenshoot/ss_produk.png) |

## Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Backend | Laravel 13, PHP 8.3 |
| Frontend | React 19, TypeScript, Inertia.js v2 |
| Styling | Tailwind CSS 3, shadcn/ui components |
| DataTable | Mantine DataTable (dengan custom styling global) |
| State | Zustand |
| Form | React Hook Form + Zod validation |
| Icons | Lucide React |
| Auth & Permission | Laravel Sanctum + Spatie Laravel Permission |
| Routing | Inertia.js + Ziggy |

## Fitur Utama

### Layout & Design System
- **Sidebar collapsible** — collapse ke icon mode, persist state via cookie
- **Header sticky** — dengan backdrop blur, dark/light mode toggle, profile dropdown
- **Dark mode** — full support dengan CSS variables (HSL), satu klik toggle
- **Responsive** — mobile sidebar (sheet overlay), grid adaptive, button full-width di mobile
- **Design tokens** — warna, radius, spacing semua dari CSS variables

### CRUD Global (`CrudDataTable`)
Komponen reusable untuk semua halaman list/index dengan fitur:

- **Faceted Filter** — multi-select filter dengan popover, checkbox, search, badges
- **Column Toggle** — hide/show kolom via dropdown "Atur Kolom"
- **Pagination** — page number buttons (1, 2, 3, ... 50), rows per page selector
- **Sorting** — klik header kolom untuk sort asc/desc
- **Search** — debounced search dengan server-side filtering
- **Bulk Select** — checkbox bulat, select all, bulk delete
- **Row Actions** — view, edit, delete (desktop: icon buttons, mobile: dropdown titik 3)
- **Responsive** — filter grid 2 kolom di mobile, button full-width

### Layout Components Global

```tsx
// Semua page tinggal pakai:
import DashboardLayout, { Header, Main } from "@/Layouts/DashboardLayout";

// DashboardLayout sudah include:
// - Sidebar (collapsible, multi-level menu)
// - Header (sticky, dark mode toggle, profile dropdown)
// - Content wrapper (padding otomatis)
```

**CrudIndexLayout** — layout global untuk halaman list:
```tsx
<CrudIndexLayout
  title="Manajemen User"
  cardTitle="Daftar Pengguna"
  cardDescription="Kelola pengguna dan hak akses."
  data={users}
  columns={columns}
  routePrefix="/users"
  filters={[...]}
  canCreate={hasPermission("create-users")}
  canEdit={hasPermission("edit-users")}
  canDelete={hasPermission("delete-users")}
/>
```

**CrudFormLayout** — layout global untuk form create/edit:
```tsx
<CrudFormLayout
  title="Tambah User"
  heading="Tambah User Baru"
  backRoute="/users"
  onSubmit={handleSubmit}
>
  {/* Form fields */}
</CrudFormLayout>
```

**CrudShowLayout** — layout global untuk halaman detail:
```tsx
<CrudShowLayout
  title="Detail User"
  heading="John Doe"
  fields={[
    { label: "Email", value: user.email },
    { label: "Role", value: user.role },
  ]}
/>
```

### Permission System

Menggunakan **Spatie Laravel Permission** dengan helper React:

```tsx
import { usePermission } from "@/hooks/usePermission";

const { hasPermission } = usePermission();

// Conditional rendering
{hasPermission("create-users") && <Button>Tambah</Button>}

// CrudDataTable otomatis:
// - Checkbox (bulk select) hanya muncul jika onBulkDelete di-pass
// - Action buttons conditional berdasar permission
```

### Sidebar Navigation (Multi-level)

```tsx
// Collapsible sub-menu
{
  title: "Manajemen User",
  icon: Users,
  subItems: [
    { title: "User", url: "/users" },
    { title: "Role", url: "/roles" },
  ],
}
```

- Auto-open jika child active
- Chevron rotate animasi buka/tutup
- Scroll position persist saat navigasi

### Log Viewer

Menggunakan **[opcodesio/log-viewer](https://github.com/opcodesio/log-viewer)** untuk melihat log aplikasi via browser.

- **URL**: `/log-viewer` (open new tab dari sidebar)
- **Akses**: Hanya role `super-admin`
- **Fitur**: Search, filter by level, real-time, multi-file support

## Setup

```bash
# Install dependencies
composer install
npm install

# Environment
cp .env.example .env
php artisan key:generate

# Database
php artisan migrate:fresh --seed

# Build
npm run build

# Development
composer dev
```

## Default Login

| Username | Password | Role |
|----------|----------|------|
| superadmin | password | Super Admin |
| testuser | password | User |

## Struktur Folder

```
resources/js/
├── Layouts/
│   └── DashboardLayout.tsx    # Layout global (sidebar + header + content)
├── Pages/
│   ├── Auth/Login.tsx         # Halaman login
│   ├── Dashboard.tsx          # Dashboard dengan metric cards + chart
│   ├── Users/                 # CRUD Users
│   ├── Roles/                 # CRUD Roles
│   └── Products/              # CRUD Products
├── components/
│   ├── ui/                    # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── sidebar.tsx
│   │   ├── faceted-filter.tsx # Multi-select filter popover
│   │   └── ...
│   ├── crud/                  # CRUD global components
│   │   ├── CrudDataTable.tsx  # DataTable reusable
│   │   ├── CrudIndexLayout.tsx
│   │   ├── CrudFormLayout.tsx
│   │   └── CrudShowLayout.tsx
│   ├── dashboard/             # Dashboard components
│   ├── ProfileDropdown.tsx
│   ├── ThemeSwitch.tsx
│   └── Search.tsx
├── hooks/
│   ├── usePermission.ts      # Permission helper
│   └── use-mobile.tsx        # Mobile detection
└── stores/
    └── authStore.ts
```

## Customization

### Menambah Menu Sidebar
Edit `resources/js/Layouts/DashboardLayout.tsx` → `navGroups`:

```tsx
{
  title: "Menu Baru",
  url: "/menu-baru",
  icon: SomeIcon,
}
```

### Mengubah Warna Theme
Edit `resources/css/app.css` → `:root` (light) dan `.dark` (dark mode).

### Menambah Halaman CRUD Baru
1. Buat Model + Migration + Controller
2. Buat page di `Pages/NamaModule/Index.tsx` menggunakan `CrudIndexLayout`
3. Tambah route di `routes/web.php`
4. Tambah menu di sidebar

## License

MIT
