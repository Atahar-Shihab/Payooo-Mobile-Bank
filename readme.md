<div align="center">

  <a href="https://atahar-shihab.github.io/Payooo-Mobile-Bank/">
    <img src="./assets/readme-hero.svg" alt="Payoo Mobile Bank — Digital Wallet & Mobile Banking Sandbox" width="100%"/>
  </a>

  <br/><br/>

  <p align="center">
    <a href="https://atahar-shihab.github.io/Payooo-Mobile-Bank/">
      <img src="https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-19b889?style=for-the-badge&logo=githubpages&logoColor=ffffff" alt="Live Demo"/>
    </a>
    <a href="https://github.com/Atahar-Shihab/Payooo-Mobile-Bank/actions/workflows/deploy-pages.yml">
      <img src="https://img.shields.io/badge/Deploy-GitHub%20Actions-6955f6?style=for-the-badge&logo=githubactions&logoColor=white" alt="CI/CD"/>
    </a>
    <img src="https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20JS-3b82f6?style=for-the-badge" alt="HTML CSS JS"/>
    <img src="https://img.shields.io/badge/PWA-Offline%20Cache-38bdf8?style=for-the-badge&logo=pwa&logoColor=white" alt="PWA"/>
    <img src="https://img.shields.io/badge/License-MIT-f5a049?style=for-the-badge" alt="License"/>
  </p>

  <p align="center">
    <a href="#quick-sandbox-access">Sandbox Access</a> ·
    <a href="#features">Features</a> ·
    <a href="#keyboard-shortcuts">Shortcuts</a> ·
    <a href="#project-structure">Project Structure</a> ·
    <a href="#run-locally">Run Locally</a>
  </p>

  <br/>

  <a href="https://atahar-shihab.github.io/Payooo-Mobile-Bank/home.html">
    <img src="./assets/readme-stats.svg" alt="Payoo Wallet Highlights" width="100%"/>
  </a>

</div>

---

## Overview

**Payoo Mobile Bank** is a client-side mobile banking and digital wallet interface modeled after everyday payment workflows in Bangladesh. It runs statically in the browser with no build step or backend server, persisting wallet balances, savings goals, virtual card preferences, custom drink recipes, and transaction history in `localStorage`.

> [!NOTE]
> This is an educational frontend demonstration. All balances, card credentials, exchange rates, and transaction receipts exist only in local browser storage.

---

<div id="quick-sandbox-access"></div>

## Quick Sandbox Access

| Field | Demo Value | Notes |
| :--- | :--- | :--- |
| **Mobile Number** | `00000000000` *(or any 11-digit `01XXXXXXXXX`)* | Click **Auto-fill** on the sign-in card |
| **Security PIN** | `0000` | Required for sign-in and outgoing transactions |
| **Welcome Promo** | `PAYOO100` | Claims `৳100.00` bonus once in Rewards |
| **Starter Balance** | `৳45,000.00` | Initialized in `payoo-wallet-v2` storage |

1. Open **[atahar-shihab.github.io/Payooo-Mobile-Bank](https://atahar-shihab.github.io/Payooo-Mobile-Bank/)**.
2. Click **Auto-fill** on the login panel and submit **Sign in to Dashboard**.
3. Use `Ctrl + K` (`Cmd + K` on macOS) anywhere in the dashboard to search actions or switch views.

---

<div id="features"></div>

## Features

### Core Wallet & Payments
- **Add Money & Send Money**: Top up from simulated bank/card channels (`City Bank`, `DBBL / Rocket`, `IBBL`, `BRAC Bank`, `Visa / Mastercard`) and send zero-fee transfers to any 11-digit number or saved contact.
- **Cash Out**: Simulated agent withdrawal with live 1.49% charge breakdown before confirmation.
- **Mobile Recharge**: Prepaid and postpaid top-ups across Grameenphone, Robi, Banglalink, Airtel, and Teletalk.
- **Utility Bills**: Bill payments for DESCO, DPDC, Dhaka WASA, Titas Gas, and ISPs with reference tracking.
- **QR Payments & Split Bill**: Generates a personal scannable SVG QR code with PNG export, merchant quick-detect simulation, and group bill splitting with service-charge calculation.
- **Inward Remittance Calculator**: Estimates BDT conversions for `USD`, `GBP`, `EUR`, `SAR`, `AED`, and `MYR` with the 2.5% cash incentive and allows depositing test amounts into the wallet.

### Virtual Card, Vaults & Gold
- **Virtual Card Controls (`Cards`)**: 3D front/back card flip, timed 15-second CVV reveal, freeze toggle, online/international switches, monthly spend limit slider, and card number regeneration.
- **Savings Vaults & Budget (`Vaults & Gold`)**: Multi-goal pockets (`Dream Getaway`, `Emergency Fund`, `Tech & Gadgets`, `Eid Shopping`), monthly spending progress against cap, and fractional 24K gold buy/sell simulation.

### Insights, Statements & Security
- **Insights & Spending Assistant**: Weekly bar chart of daily outflows, category distribution breakdown, financial health score gauge, and a quick-query ledger assistant.
- **Activity Ledger & Statements**: Searchable history with category filters, period filters, transaction receipt modals, CSV export, JSON backup, and printable HTML/PDF account statements.
- **Lock Screen & Themes**: 4-digit PIN lock overlay (`Lock Wallet`), Light/Dark theme persistence, and subtle Web Audio feedback with mute toggle.

### Payoo Café Rewards & Background Modes
- **Partner Drink Cards & Custom Builder (`Rewards & Café`)**: Browse and filter 9 café items (*Uji Ceremonial Matcha*, *Single-Origin Cold Brew*, *Dragonfruit Lychee Tonic*, *Salted Caramel Cortado*, *Yuzu Espresso Tonic*, *Hibiscus Berry Cooler*, *Single-Estate Dark Mocha*, *Cardamom Pistachio Latte*, *Roasted Hojicha Latte*), build and save custom drinks via the **Custom Drink Builder** (with optional curated pairing suggestions), pay with balance or reward points, and print QR pickup vouchers.
- **Landing & Dashboard Video Modes**: Toggle between **Ambient Video**, **3D Card** (Three.js), and **Solid Dark** on the landing page, or enable the subtle video backdrop inside the dashboard via the topbar film button.

<details>
<summary>Service limits & fees summary</summary>

| Service | Channels / Scope | Fee | Validation |
| :--- | :--- | :--- | :--- |
| **Add Money** | City Bank, DBBL/Rocket, IBBL, BRAC Bank, Cards | ৳0.00 | 8–18 digit account, 4-digit PIN |
| **Send Money** | Any 11-digit BD mobile (`01XXXXXXXXX`) | ৳0.00 | Valid phone, balance check, PIN |
| **Cash Out** | Payoo Agent simulation | 1.49% | Balance covers amount + fee |
| **Mobile Recharge** | GP, Robi, Banglalink, Airtel, Teletalk | ৳0.00 | Phone + prepaid/postpaid |
| **Pay Bill** | DESCO, DPDC, WASA, Titas, Carnival, Link3 | ৳0.00 | Customer reference + balance |
| **Café Order** | Payoo Café partner lounge menu | ৳0.00 | Deducts wallet or reward pts |

</details>

---

## Sandbox Configuration

<div align="center">
  <img src="./assets/readme-terminal.svg" alt="Payoo Sandbox Configuration Summary" width="100%"/>
</div>

---

<div id="keyboard-shortcuts"></div>

## Keyboard Shortcuts & Quick Commands

Press `Ctrl + K` (Windows/Linux) or `Cmd + K` (macOS) to open the quick command palette:

```text
> send           Open Send Money dialog
> cafe           Open Rewards & Café menu
> build-drink    Open Custom Drink Builder
> order-matcha   Order Uji Ceremonial Matcha (৳280)
> video-bg       Toggle dashboard ambient video
> theme          Switch Light / Dark theme
> statement      Open printable account statement
> export         Download transaction CSV
```

| Shortcut | Scope | Action |
| :--- | :--- | :--- |
| `Ctrl + K` / `Cmd + K` | Dashboard | Open / close quick command palette |
| `Alt + T` | Dashboard | Toggle Light / Dark mode |
| `↑` / `↓` + `Enter` | Command Palette | Select highlighted command |
| `Esc` | Global | Dismiss open dialog or palette |

---

<div id="project-structure"></div>

## Project Structure

```text
Payooo-Mobile-Bank/
├── .github/workflows/
│   └── deploy-pages.yml      # GitHub Pages deployment workflow
├── assets/
│   ├── css/app.css           # Shared theme tokens, dashboard, cards, and print styles
│   ├── video/bg-cinematic.mp4# Local looping background video for offline/static use
│   ├── logo.png              # App icon & brand mark
│   └── readme-*.svg          # README visual summary cards
├── script/
│   ├── app.js                # State engine, modals, ledger, QR SVG, Café & charts
│   └── landing-3d.js         # Optional Three.js 3D card scene on index.html
├── index.html                # Landing page & sign-in portal
├── home.html                 # Dashboard application shell
├── manifest.json             # PWA web manifest
├── sw.js                     # Offline asset cache service worker (payoo-v3.3)
└── readme.md                 # Project documentation
```

<details>
<summary>LocalStorage schema (`payoo-wallet-v2`)</summary>

```json
{
  "balance": 45000,
  "rewardPoints": 150,
  "goal": 18400,
  "goalTarget": 60000,
  "monthlyBudget": 25000,
  "goldGrams": 1.25,
  "goldMarketPrice": 11850,
  "pin": "0000",
  "theme": "light",
  "virtualCard": {
    "number": "4532 8891 7623 9184",
    "holder": "SHIHAB ATAHAR",
    "expiry": "10/29",
    "cvv": "782",
    "frozen": false,
    "spendLimit": 30000
  },
  "vaults": [],
  "drinks": [],
  "contacts": [],
  "notifications": [],
  "history": []
}
```

Use **Account Profile → Export JSON** to download your live state or **Reset Demo Data to Default** to restore initial values.

</details>

---

<div id="run-locally"></div>

## Run Locally

No dependencies or build tooling are required. Because `index.html` and `home.html` register a Service Worker and load local ES/video assets cleanly over HTTP, serve the repository with any static server:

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
