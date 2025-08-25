# ZeroBin (College Project Starter)

Full-stack starter for a simple donor–recipient matching app (Food, Clothes, Groceries).

## 1) Prerequisites
- Node.js LTS (v18+ recommended)
- MongoDB (local) **or** MongoDB Atlas connection string

## 2) Run Backend (API)
```bash
cd backend
cp .env.example .env      # On Windows use: copy .env.example .env
npm install
npm run dev               # or: npm start
```
- By default, API runs at `http://localhost:5000`
- Health check: `GET /api/health`

## 3) Run Frontend (static)
Open `frontend/index.html` directly in a browser (or use VS Code Live Server).

> Set backend URL via the **API** button in the header. Default is `http://localhost:5000`.

## 4) API Examples
Create a donation:
```bash
curl -X POST http://localhost:5000/api/donations \
  -H "Content-Type: application/json" \
  -d '{"category":"Food","title":"Veg biryani","location":"Belagavi","contact":"+91-9xxxxxxx","quantity":"10 plates"}'
```

List donations:
```bash
curl "http://localhost:5000/api/donations?category=Food&status=available&q=veg"
```

Mark as claimed:
```bash
curl -X PATCH http://localhost:5000/api/donations/<id>/claim
```

Delete:
```bash
curl -X DELETE http://localhost:5000/api/donations/<id>
```

## 5) Deploy (quick notes)
- **MongoDB Atlas**: Create a free cluster → get connection string → set `MONGO_URI` in `.env`.
- **Backend**: Deploy to Render/Railway. Set env vars `MONGO_URI`, `PORT` (e.g., 8080), and optional `CORS_ORIGIN` to your frontend domain.
- **Frontend**: Deploy `frontend/` to Netlify/Vercel as a static site.

## 6) Next Steps (ideas)
- Auth (donor/NGO) with JWT
- Image upload (food photos) with Cloudinary/S3
- Geolocation & map search
- Donation expiry automation using TTL (already supported via `expiresAt`)
- Admin dashboard & analytics
```

Happy building! 🚀
