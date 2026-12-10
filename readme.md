# Payoo Mobile Bank

A client-side mobile banking and digital wallet web application modeled after everyday payment workflows in Bangladesh. Runs completely in the browser with vanilla HTML, CSS, and JavaScript, persisting wallet state, savings vaults, virtual card settings, custom café orders, and transaction history in `localStorage`.

**Live Demo:** [atahar-shihab.github.io/Payooo-Mobile-Bank](https://atahar-shihab.github.io/Payooo-Mobile-Bank/)

> [!NOTE]
> This is a frontend educational demonstration. Balances, card details, FX conversions, and receipts exist strictly in local browser storage.

---

## Quick Sandbox Access

| Field | Demo Value | Notes |
| :--- | :--- | :--- |
| **Mobile Number** | `11111111111` *(or any 11-digit `01XXXXXXXXX`)* | Click **Auto-fill** on the sign-in panel |
| **Security PIN** | `1111` | Required for login and outgoing transactions |
| **Welcome Promo** | `PAYOO100` | Claims `৳100.00` once in Rewards |
| **Starter Balance** | `৳45,000.00` | Stored under `payoo-wallet-v2` in `localStorage` |

1. Open `index.html` (or the GitHub Pages URL).
2. Click **Auto-fill** on the login card and submit **Sign in to Dashboard**.
3. Press `Ctrl + K` (`Cmd + K` on macOS) anywhere in the dashboard to open the command palette.

---

## Features

### Core Wallet & Payments
- **Add Money & Send Money**: Top up from simulated bank/card channels (`City Bank`, `DBBL / Rocket`, `IBBL`, `BRAC Bank`, `Visa / Mastercard`) and send zero-fee transfers to any 11-digit number or saved contact.
- **Cash Out**: Simulated agent withdrawal showing the 1.49% fee breakdown before confirmation.
- **Mobile Recharge & Utility Bills**: Prepaid/postpaid top-ups across local carriers and utility bill payments (`DESCO`, `DPDC`, `Dhaka WASA`, `Titas Gas`, ISPs) with reference numbers.
- **QR Payments & Group Split**: Scannable SVG QR generation with PNG export, simulated merchant QR detection, and group bill splitting with tip/charge sharing.
- **Remittance Estimator**: Estimates BDT conversions for `USD`, `GBP`, `EUR`, `SAR`, `AED`, and `MYR` including the 2.5% cash incentive.

### Cards, Vaults & Gold
- **Virtual Card Controls (`Cards`)**: Instant front/back card inspection toggle, timed 15-second CVV reveal, freeze/unfreeze switch, online/international toggles, monthly spend limit slider, and credential regeneration.
- **Savings Vaults & 24K Gold (`Vaults & Gold`)**: Multi-goal savings pockets (`Dream Getaway`, `Emergency Fund`, `Tech & Gadgets`, `Eid Shopping`), monthly budget tracking, and simulated 24K gold buy/sell trades.

### Insights, Activity & Security
- **Insights & Spending Assistant**: Weekly outflow bar chart, category breakdown from recorded transactions, financial health score summary, and local-data query assistant.
- **Ledger & Printable Statements**: Searchable transaction history with type/period filters, itemized receipt modals, CSV export, JSON backup/restore, and printable HTML account statements.
- **Screen Lock & Themes**: 4-digit PIN lock screen (`Lock Wallet` or profile settings) and Light/Dark theme persistence.

### Rewards & Partner Café
- **Drink Menu & Custom Builder (`Rewards & Café`)**: Browse and filter 9 partner café drinks, customize and save recipes via the **Custom Drink Builder** (with optional pairing presets), pay with wallet balance or reward points, and generate QR pickup vouchers.

---

## Service Limits & Validation

| Service | Channels / Scope | Fee | Validation |
| :--- | :--- | :--- | :--- |
| **Add Money** | City Bank, DBBL/Rocket, IBBL, BRAC Bank, Cards | `৳0.00` | 8–18 digit account, 4-digit PIN |
| **Send Money** | Any 11-digit BD mobile (`01XXXXXXXXX`) | `৳0.00` | Valid phone, balance check, PIN |
| **Cash Out** | Agent withdrawal simulation | `1.49%` | Balance covers amount + fee |
| **Mobile Recharge** | GP, Robi, Banglalink, Airtel, Teletalk | `৳0.00` | Valid number + prepaid/postpaid |
| **Pay Bill** | DESCO, DPDC, WASA, Titas, Carnival, Link3 | `৳0.00` | Customer reference + balance |
| **Café Order** | Payoo Café partner lounge menu | `৳0.00` | Deducts wallet balance or reward points |

---

## Keyboard Shortcuts

| Shortcut | Scope | Action |
| :--- | :--- | :--- |
| `Ctrl + K` / `Cmd + K` | Dashboard | Open / close quick command palette |
| `Alt + T` | Dashboard | Toggle Light / Dark theme |
| `↑` / `↓` + `Enter` | Command Palette | Navigate and execute action |
| `Esc` | Global | Dismiss open dialog or palette |

---

## Project Structure

```text
Payooo-Mobile-Bank/
├── .github/workflows/
│   └── deploy-pages.yml      # GitHub Pages deployment workflow
├── assets/
│   ├── css/app.css           # Theme tokens, landing portal, dashboard, and print styles
│   ├── logo.png              # Brand mark icon
│   └── Logo-full.png         # Full wordmark graphic
├── script/
│   └── app.js                # State engine, modals, ledger, QR SVG, café & insights
├── index.html                # Product landing page & sign-in portal
├── home.html                 # Dashboard application shell
├── manifest.json             # PWA web manifest
├── sw.js                     # Offline asset cache service worker (payoo-v4.1)
└── readme.md                 # Project documentation
```

---

## Run Locally

No build tools or package installation are required. Serve the directory with any static HTTP server so browser storage and the service worker behave as expected:

```bash
# Node.js
npx serve .

# Python 3
python -m http.server 3000
```

Then open `http://localhost:3000` in your browser.

---

## Author

Created by **[Shihab Atahar](https://github.com/Atahar-Shihab)** · Original UI design reference: [payoo-MFS.fig](./payoo-MFS.fig).

Licensed under the MIT License.
