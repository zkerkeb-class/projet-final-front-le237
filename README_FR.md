# Njangi DApp — Rotating Savings with Blockchain Trace

A decentralized rotating savings application (**Njangi/Tontine**) built with React, Node.js, MongoDB, and Solana blockchain.

[YOUTUBE VIDEO](https://youtu.be/xjNT5GrvxMw)

![alt text](image.png)

## Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Frontend    | React 19 + Vite + TailwindCSS v4    |
| Backend     | Node.js + Express                   |
| Database    | MongoDB (Mongoose)                  |
| Blockchain  | Solana Devnet (@solana/web3.js)      |
| Wallet      | Phantom Wallet                      |

## Quick Start

### Prerequisites

- **Node.js** ≥ 18
- **MongoDB** running locally on `mongodb://localhost:27017`
- **Phantom Wallet** browser extension (for Solana transactions)

### 1. Backend

```bash
cd backend
npm install
npm run dev
```

Server starts at `http://localhost:5000`

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

App opens at `http://localhost:5173`

### Environment Variables

Backend `.env`:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/jangi-dapp
JWT_SECRET=jangi_dapp_secret_key_2026
SOLANA_NETWORK=devnet
```

## Demo Flow

1. Register 3 users
2. User 1 creates a group (e.g. "Family Njangi", 0.5 SOL)
3. Users 2 & 3 join the group using the group ID
4. Creator starts the cycle
5. Each member contributes (sends SOL to treasury, pastes tx hash)
6. Once all contribute → payout auto-triggers to the next member in rotation
7. View transaction hashes on Solana Explorer

## API Endpoints

### Auth
- `POST /api/auth/register` — Register
- `POST /api/auth/login` — Login
- `GET  /api/auth/profile` — Get profile (auth required)
- `PUT  /api/auth/wallet` — Link wallet address

### Groups
- `POST /api/groups` — Create group
- `GET  /api/groups` — My groups
- `GET  /api/groups/all` — All groups
- `GET  /api/groups/:id` — Group details
- `POST /api/groups/:id/join` — Join group
- `POST /api/groups/:id/start` — Start cycle

### Payments
- `POST /api/payments/contribute` — Submit contribution
- `POST /api/payments/verify` — Verify Solana tx
- `GET  /api/payments/mine` — My transactions

## Project Structure

```
backend/
  src/
    config/solana.js
    controllers/
    middleware/
    models/
    routes/
    services/
    server.js

frontend/
  src/
    api/axios.js
    components/
    context/
    pages/
    App.jsx
    main.jsx
    index.css
```