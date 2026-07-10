# FashionAI Database

FashionAI uses MongoDB with three primary collections:

- `users`: authentication, preferences, wishlist, and saved AI color analyses
- `products`: indexed catalog with category, color, pattern, season, occasion, price, rating, tags, and optional visual embeddings
- `orders`: checkout history with price snapshots

## Local MongoDB

Use Docker:

```bash
docker compose up -d mongo
```

Seed products and the admin user:

```bash
npm run seed
```

Admin login:

```text
admin@fashionai.dev
Admin@123
```

## Scale Notes

- Use compound indexes for high-traffic filters such as `{ category, color, price }`.
- Store product images in a CDN or object storage service.
- Precompute visual embeddings for large catalogs.
- Move analytics and recommendation logs to separate collections when traffic grows.
