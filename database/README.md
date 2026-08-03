# FashionAI SQL Database

FashionAI now uses SQLite for the main application database.

## Files

- `fashionai.sqlite` is generated locally by `python backend/seed_sql.py`.
- The generated `.sqlite` file is ignored by Git.

## Seed

```powershell
python backend\seed_sql.py
```

This creates:

- `users`
- `products`
- `orders`

It also inserts 700 sample fashion products and this admin user:

```text
admin@fashionai.dev
Admin@123
```
