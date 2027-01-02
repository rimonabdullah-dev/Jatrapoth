# Jatrapoth

Frontend of a local bus management system for Dhaka (university ISD project).
Three panels: Passenger, Bus Owner and Admin.

Built with React, Vite, React Router, Lucide icons and plain CSS.

## Run

```bash
npm install
npm run dev
```

Other commands: `npm run build`, `npm run lint`.

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Passenger | passenger@example.com | passenger123 |
| Bus owner | owner@example.com | owner123 |
| Admin | admin@example.com | admin123 |

## Important

- There is **no backend or database yet**. All data is sample data held in memory, so every change is lost when the page is reloaded.
- Login and role checks are for demonstration only and are not secure. A backend must enforce them.
- Fares and routes are sample values, not official BRTA data.

## Folders

- `src/pages` – one file per screen
- `src/layouts` – panel layouts
- `src/components/common` – shared components
- `src/services` – business logic (to be replaced by API calls later)
- `src/data` – sample data
