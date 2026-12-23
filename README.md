# Super Admin

Super Admin dashboard for the School ERP platform by Tensei Tech Pvt. Ltd.

## Status

Front-end prototype: one HTML file, `super-admin-dashboard.html`, with sample data. There is no login, backend or saved data yet, and nothing is deployed.

## Quick start (Windows PowerShell)

To see the dashboard, open `super-admin-dashboard.html` in a browser.

To run the checks you need Node.js 24:

```powershell
corepack enable
pnpm install
pnpm run check
```

## Checks

| Command          | What it does                                          |
| ---------------- | ----------------------------------------------------- |
| `pnpm run lint`  | Validates the HTML                                    |
| `pnpm run test`  | Opens every menu screen and fails on any script error |
| `pnpm run check` | Both of the above                                     |

GitHub Actions runs the same checks on every pull request and every push to `main`, and also scans the history for leaked passwords and keys.

## Contributing

Branch from `main`, open a pull request, wait for **CI passed**, then merge. Never commit passwords, keys or `.env` files.
