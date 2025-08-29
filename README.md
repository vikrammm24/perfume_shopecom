# Perfume Shop — Full Stack

A complete, minimal full-stack perfume e-commerce sample with:
- **Frontend**: React + Vite
- **Backend**: Node.js + Express + MongoDB (Mongoose)
- **Data**: Seed script populates products and reviews

## Quick Start

### 1) Backend
```bash
cd backend
cp .env.example .env   # set MONGO_URI if needed
npm install
npm run seed           # populate DB with 5 perfumes + starter reviews
npm run dev            # starts http://localhost:5000
```

### 2) Frontend
```bash
cd ../frontend
npm install
npm run dev            # starts http://localhost:5173
```

Open http://localhost:5173 — the homepage fetches products from the database (no static data). Click any card to view the product page, gallery, sizes, reviews, and share options.

## Notes
- Review POST body: `{ "user": "Name", "comment": "Text", "rating": 5 }`
- All product data is sourced from MongoDB via the backend API to satisfy "Use only the Database to get data".
- Feel free to extend with cart, auth, filters, and search.
