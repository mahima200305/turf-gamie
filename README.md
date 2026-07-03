# TurfGamie - Premium Sports Turf Booking Platform

TurfGamie is a modern, high-performance web application designed to simplify sports court and turf scheduling. Built with a React/Vite frontend, Node/Express backend, and MongoDB database.

## Key Features

1. **Brand Identity**: Rebranded from Gamesville/TurfTribe to TurfGamie with premium aesthetics.
2. **Premium Design System**: Clean responsive layout featuring custom glassmorphism panels, linear gradients, soft shadow layers, and visual ratings.
3. **Database Integration**: Powered exclusively by MongoDB with Mongoose schemas (no fallback arrays or Supabase dependencies).
4. **Real-time verification**: Instant slot checking, payment simulations, and dashboard listings.
5. **Conflict Lock**: Double booking prevention enforced at the database level.
6. **Role Access**: Secure user profiles and admin controls for turf inventories.

---

## Project Structure

```text
project-root/
│
├── frontend/
│   ├── src/            # React Source Files
│   ├── public/         # Static Assets
│   ├── package.json    # Frontend Dependencies
│   └── vite.config.js  # Vite Config
│
├── backend/
│   ├── config/         # MongoDB Configuration
│   ├── controllers/    # API Request Handlers
│   ├── middleware/     # Auth & Role Verifiers
│   ├── models/         # Mongoose DB Schemas
│   ├── routes/         # Express API Endpoints
│   ├── utils/          # Helper Functions
│   ├── server.js       # Main server entry
│   └── package.json    # Backend Dependencies
│
└── README.md           # Documentation
```

---

## Installation & Setup

Ensure you have [Node.js](https://nodejs.org/) and a local [MongoDB](https://www.mongodb.com/) instance running.

### 1. Backend Setup

Open a terminal and navigate to the backend folder:
```bash
cd backend
npm install
```

Create an `.env` file inside the `backend` folder with these variables:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/turfgamie
JWT_SECRET=turfgamie_secret_jwt_key_2026
```

Seed the database with default turfs, admin, and test users:
```bash
node seed.js
```

Start the backend development server:
```bash
npm run dev
```

The backend server starts on: **http://localhost:5000**

---

### 2. Frontend Setup

Open a new terminal and navigate to the frontend folder:
```bash
cd frontend
npm install
```

Create an `.env` file inside the `frontend` folder:
```env
VITE_API_URL=http://localhost:5000
```

Start the frontend Vite development server:
```bash
npm run dev
```

The frontend application runs on: **http://localhost:5173**

---

## Verification & Testing

To run the database integration tests:
```bash
cd backend
node test-db.js
```
Expected output: `--- ALL INTEGRATION TESTS PASSED ---`
