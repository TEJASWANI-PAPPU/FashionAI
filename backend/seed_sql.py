import json
import sqlite3
from pathlib import Path
from werkzeug.security import generate_password_hash

ROOT = Path(__file__).resolve().parents[1]
DB_PATH = ROOT / "database" / "fashionai.sqlite"

categories = ["Shirts", "T-Shirts", "Dresses", "Sarees", "Kurtis", "Jeans", "Jackets", "Hoodies", "Shoes", "Bags", "Earrings", "Necklaces", "Watches", "Accessories"]
colors = ["Emerald Green", "Royal Blue", "Burgundy", "Navy Blue", "Teal", "Ivory", "Charcoal", "Mustard", "Plum", "Forest Green", "Coral", "Black", "White", "Olive", "Rose Pink", "Lavender", "Maroon", "Copper", "Sky Blue", "Chocolate"]
patterns = ["Solid", "Floral", "Striped", "Printed", "Embroidered", "Checked", "Geometric", "Denim"]
seasons = ["Summer", "Winter", "Rainy", "Spring", "All Season"]
occasions = ["Casual", "Office", "Party", "Festive", "Wedding", "Travel", "College", "Date Night"]
genders = ["Women", "Men", "Unisex"]
images = {
    "Shirts": "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80",
    "T-Shirts": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
    "Dresses": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
    "Sarees": "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80",
    "Kurtis": "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=80",
    "Jeans": "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80",
    "Jackets": "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=900&q=80",
    "Hoodies": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80",
    "Shoes": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    "Bags": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80",
    "Earrings": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80",
    "Necklaces": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80",
    "Watches": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80",
    "Accessories": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80",
}

schema = """
drop table if exists products;
drop table if exists orders;
drop table if exists users;
create table users (
  id integer primary key autoincrement,
  name text not null,
  email text unique not null,
  password_hash text not null,
  role text not null default 'user',
  preferences text default '{}',
  color_analyses text default '[]',
  created_at datetime default current_timestamp
);
create table products (
  id integer primary key autoincrement,
  name text not null,
  category text not null,
  color text not null,
  sub_color text,
  pattern text,
  season text,
  occasion text,
  gender text,
  price integer not null,
  rating real not null,
  image_url text,
  tags text,
  description text,
  stock integer default 100
);
create table orders (
  id integer primary key autoincrement,
  user_id integer,
  items text not null,
  total integer not null,
  status text default 'Placed',
  created_at datetime default current_timestamp
);
create index idx_products_search on products(category, color, occasion, season, price, rating);
"""

DB_PATH.parent.mkdir(parents=True, exist_ok=True)
conn = sqlite3.connect(DB_PATH)
conn.executescript(schema)

for index in range(700):
    category = categories[index % len(categories)]
    color = colors[(index * 3) % len(colors)]
    pattern = patterns[(index * 5) % len(patterns)]
    season = seasons[(index * 7) % len(seasons)]
    occasion = occasions[(index * 11) % len(occasions)]
    gender = genders[index % len(genders)]
    price = 499 + ((index * 137) % 9500)
    rating = round(3.6 + ((index * 17) % 15) / 10, 1)
    tags = [category.lower(), color.lower(), pattern.lower(), season.lower(), occasion.lower()]
    conn.execute(
        """insert into products(name, category, color, sub_color, pattern, season, occasion, gender, price, rating, image_url, tags, description, stock)
        values(?,?,?,?,?,?,?,?,?,?,?,?,?,?)""",
        (
            f"{color} {pattern} {category}",
            category,
            color,
            color.split(" ")[-1],
            pattern,
            season,
            occasion,
            gender,
            price,
            rating,
            images[category],
            json.dumps(tags),
            f"{color} {category.lower()} with a {pattern.lower()} finish for {occasion.lower()} styling.",
            25 + (index % 140),
        ),
    )

conn.execute(
    "insert into users(name, email, password_hash, role, preferences, color_analyses) values(?,?,?,?,?,?)",
    ("FashionAI Admin", "admin@fashionai.dev", generate_password_hash("Admin@123"), "admin", "{}", "[]"),
)
conn.commit()
conn.close()
print(f"Seeded SQLite database at {DB_PATH}")
print("Admin login: admin@fashionai.dev / Admin@123")
