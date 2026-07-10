# FashionAI

FashionAI is a production-style full-stack AI fashion e-commerce platform with weather-aware recommendations, AI color analysis, visual search, smart outfit generation, and FashionBot.

## Folder Structure

```text
FashionAI/
  frontend/    React, Tailwind CSS, responsive UI served on port 3000
  backend/     Node.js, Express.js, MongoDB, REST APIs
  ai/          Python FastAPI, OpenCV, NumPy, Scikit-learn
  database/    Product seed blueprint and sample data generator
  docs/        API and architecture documentation
```

## Features

- JWT registration and login
- Product catalog with search, filters, sorting, cart, checkout, wishlist-ready schema
- Admin dashboard for users, orders, products, and stats
- MongoDB product schema designed for thousands of products
- Seed generator with hundreds of products across colors, categories, seasons, occasions, and patterns
- Weather-based recommendations using OpenWeather API with demo fallback
- Browser geolocation support
- Advanced color analysis with skin tone, undertone, contrast, seasonal palette, top colors, and avoid colors
- 200-color AI palette ranking in the Python service
- Color-to-product matching and complete outfit suggestions
- Text, camera, and gallery visual search flows
- FashionBot using OpenAI when configured, with a local fallback
- Dark mode and responsive layouts

## Setup

### 1. Install dependencies

```bash
npm install
npm run install:all
cd ai
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

### 2. Environment variables

Copy the examples:

```bash
copy backend\.env.example backend\.env
copy frontend\.env.example frontend\.env
copy ai\.env.example ai\.env
```

Set at least:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/fashionai
JWT_SECRET=replace-with-a-long-random-secret
CLIENT_URL=http://127.0.0.1:3000
AI_SERVICE_URL=http://localhost:8000
```

Optional:

```env
OPENWEATHER_API_KEY=your-key
OPENAI_API_KEY=your-key
CHAT_PROVIDER=openai
```

### 3. Seed MongoDB

```bash
npm run seed
```

Admin account:

```text
admin@fashionai.dev
Admin@123
```

### 4. Run the platform

Backend:

```bash
npm run dev --prefix backend
```

Frontend:

```bash
npm run dev --prefix frontend
```

AI service:

```bash
cd ai
uvicorn app.main:app --reload --port 8000
```

Open the frontend at `http://127.0.0.1:3000`.

## Blank Page Fix

- Do not open `frontend/index.html` directly.
- Use `http://127.0.0.1:3000`, not the old `5173` tab.
- The current frontend `dev` script builds and previews the production bundle because Vite's live dev optimizer can fail in restricted Windows/OneDrive folders.
- The shop page includes demo products, so the frontend still renders before MongoDB is running.
- For login, orders, admin, AI upload history, and seeded products, start MongoDB and the backend.

## Recommended Run Order

On Windows, double-click `RUN_FASHIONAI.bat` or run:

```powershell
.\RUN_FASHIONAI.bat
```

Then open `http://127.0.0.1:5000`.

Keep the runner window open. Closing it stops the website.

## Database With Docker

If MongoDB is not installed locally, run:

```bash
docker compose up -d mongo
npm run seed
```

## Production Notes

- Replace demo image URLs with CDN-hosted product assets.
- Use MongoDB Atlas and create compound indexes for the highest-traffic filters.
- Move file uploads to object storage such as S3 or Cloudinary.
- Add payment integration such as Razorpay or Stripe.
- Add automated tests for API controllers, auth middleware, and recommendation services.
- Use a job queue for large catalog embedding generation.
