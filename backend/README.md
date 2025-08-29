# Perfume Shop Backend

## Setup
1. Copy `.env.example` to `.env` and set `MONGO_URI` (e.g. local or MongoDB Atlas).
2. Install deps and run:
```bash
npm install
npm run seed
npm run dev
```

## Endpoints
- `GET /api/products` — list products (from MongoDB)
- `GET /api/products/:id` — product + reviews
- `POST /api/products/:id/review` — add a review (JSON body: user, comment, rating)
