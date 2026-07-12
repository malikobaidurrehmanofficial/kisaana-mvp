# Kisaana

Punjab Smart Agriculture Intelligence Platform.

Kisaana is a Next.js 16 App Router MVP for a Government of Punjab wheat-management platform. It uses TypeScript, Tailwind CSS, shadcn/base-ui components, Lucide icons, Recharts, localStorage seed data, and an enterprise-style folder structure prepared for future backend replacement.

## Implemented Scope

- Responsive landing website at `/`
- Authentication UI screens: `/login`, `/forgot-password`, `/otp`, `/reset-password`
- Dashboard shell with collapsible sidebar, topbar, breadcrumbs, search, notifications, profile area, and theme toggle
- Dashboard widgets: overview cards, weather, map placeholder, production chart, storage chart, alerts, notifications, and quick actions
- LocalStorage-backed module workspaces for farmers, lands, crops, procurement, storage, alerts, reports, admin users, settings, profile, analytics placeholders, and AI placeholders
- Tables with search, status filters, sorting, pagination, export, details, add/edit forms, validation, delete confirmation, and undo
- HCI notes and implementation matrix in `docs/HCI_IMPLEMENTATION.md`

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Validation

```bash
npm run lint
npm run build
```

## Architecture

- `src/app` - Next.js App Router routes
- `src/components` - reusable layout and UI components
- `src/features` - feature-level modules for dashboard, auth, and data workspaces
- `src/data` - localStorage seed data
- `src/lib` - utilities and storage adapter
- `src/services` - replaceable CRUD service abstraction
- `src/types` - domain models
- `src/constants` - navigation and Punjab district data

All MVP data is stored in browser localStorage under the `kisaana_` prefix. The UI is intentionally wired through a storage adapter and module configuration so a future MongoDB/API backend can replace localStorage with minimal UI churn.
