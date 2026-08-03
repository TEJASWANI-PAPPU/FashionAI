import base64
import hashlib
import hmac
import json
import os
import random
import sqlite3
import time
from functools import wraps
from pathlib import Path

from flask import Flask, g, jsonify, request, send_from_directory
from flask_cors import CORS
from werkzeug.security import check_password_hash, generate_password_hash

ROOT = Path(__file__).resolve().parents[1]
DATABASE_PATH = ROOT / os.getenv("DATABASE_PATH", "database/fashionai.sqlite")
FRONTEND_DIST = ROOT / "frontend" / "dist"
JWT_SECRET = os.getenv("JWT_SECRET", "fashionai-local-development-secret-change-before-production")

app = Flask(__name__, static_folder=str(FRONTEND_DIST), static_url_path="")
CORS(app)


def db():
    if "db" not in g:
        DATABASE_PATH.parent.mkdir(parents=True, exist_ok=True)
        g.db = sqlite3.connect(DATABASE_PATH)
        g.db.row_factory = sqlite3.Row
    return g.db


@app.teardown_appcontext
def close_db(_error):
    connection = g.pop("db", None)
    if connection:
        connection.close()


def query(sql, params=(), one=False):
    rows = db().execute(sql, params).fetchall()
    data = [dict(row) for row in rows]
    return data[0] if one and data else None


def execute(sql, params=()):
    cur = db().execute(sql, params)
    db().commit()
    return cur


def encode_token(payload):
    body = base64.urlsafe_b64encode(json.dumps(payload).encode()).decode().rstrip("=")
    sig = hmac.new(JWT_SECRET.encode(), body.encode(), hashlib.sha256).hexdigest()
    return f"{body}.{sig}"


def decode_token(token):
    try:
        body, sig = token.split(".", 1)
        expected = hmac.new(JWT_SECRET.encode(), body.encode(), hashlib.sha256).hexdigest()
        if not hmac.compare_digest(sig, expected):
            return None
        padded = body + "=" * (-len(body) % 4)
        payload = json.loads(base64.urlsafe_b64decode(padded.encode()).decode())
        if payload.get("exp", 0) < time.time():
            return None
        return payload
    except Exception:
        return None


def current_user():
    header = request.headers.get("Authorization", "")
    token = header.replace("Bearer ", "", 1) if header.startswith("Bearer ") else ""
    payload = decode_token(token) if token else None
    if not payload:
        return None
    return query("select id, name, email, role, preferences, color_analyses from users where id = ?", (payload["id"],), one=True)


def login_required(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        user = current_user()
        if not user:
            return jsonify({"message": "Authentication required"}), 401
        g.user = user
        return fn(*args, **kwargs)
    return wrapper


def admin_required(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        user = current_user()
        if not user or user["role"] != "admin":
            return jsonify({"message": "Admin access required"}), 403
        g.user = user
        return fn(*args, **kwargs)
    return wrapper


def parse_json_field(value, fallback):
    if not value:
        return fallback
    try:
        return json.loads(value)
    except Exception:
        return fallback


def user_response(user):
    return {
        "id": user["id"],
        "name": user["name"],
        "email": user["email"],
        "role": user["role"],
        "preferences": parse_json_field(user.get("preferences"), {}),
        "colorAnalyses": parse_json_field(user.get("color_analyses"), []),
        "wishlist": []
    }


def product_response(product):
    item = dict(product)
    item["_id"] = item.pop("id")
    item["subColor"] = item.pop("sub_color")
    item["imageUrl"] = item.pop("image_url")
    item["tags"] = parse_json_field(item.get("tags"), [])
    return item


def color_analysis_result():
    colors = [
        ("Emerald Green", "#046307", 98), ("Royal Blue", "#4169e1", 96), ("Burgundy", "#800020", 94),
        ("Navy Blue", "#000080", 92), ("Teal", "#008080", 90), ("Mustard", "#ffdb58", 88),
        ("Plum", "#673147", 86), ("Forest Green", "#228b22", 84), ("Charcoal", "#36454f", 82),
        ("Copper", "#b87333", 80)
    ]
    avoid = [
        ("Icy Pink", "#f8c8dc", 38), ("Ash Gray", "#b2beb5", 40), ("Neon Yellow", "#ffff00", 42),
        ("Powder Blue", "#b0e0e6", 44), ("Pastel Lavender", "#d8bfd8", 46), ("Cool Beige", "#d8cab8", 48),
        ("Mint Ice", "#d5f5e3", 50), ("Silver", "#c0c0c0", 51), ("Pale Peach", "#ffe5b4", 52),
        ("Light Taupe", "#b38b6d", 53)
    ]
    return {
        "skinTone": "Medium",
        "undertone": "Neutral Warm",
        "eyeColor": "Dark Brown",
        "hairColor": "Black",
        "contrastLevel": "High",
        "seasonalPalette": "Deep Autumn",
        "confidence": 0.86,
        "recommendedColors": [{"name": n, "hex": h, "score": s} for n, h, s in colors],
        "avoidColors": [{"name": n, "hex": h, "score": s} for n, h, s in avoid]
    }


@app.get("/health")
def health():
    return jsonify({"status": "ok", "service": "FashionAI Flask API", "database": str(DATABASE_PATH)})


@app.post("/api/auth/register")
def register():
    data = request.get_json(force=True)
    if not data.get("email") or not data.get("password") or not data.get("name"):
        return jsonify({"message": "Name, email and password are required"}), 400
    existing = query("select id from users where email = ?", (data["email"].lower(),), one=True)
    if existing:
        return jsonify({"message": "Email already registered"}), 409
    cur = execute(
        "insert into users(name, email, password_hash, role, preferences, color_analyses) values(?,?,?,?,?,?)",
        (data["name"], data["email"].lower(), generate_password_hash(data["password"]), "user", "{}", "[]")
    )
    user = query("select id, name, email, role, preferences, color_analyses from users where id = ?", (cur.lastrowid,), one=True)
    token = encode_token({"id": user["id"], "role": user["role"], "exp": time.time() + 7 * 86400})
    return jsonify({"token": token, "user": user_response(user)}), 201


@app.post("/api/auth/login")
def login():
    data = request.get_json(force=True)
    user = query("select * from users where email = ?", (data.get("email", "").lower(),), one=True)
    if not user or not check_password_hash(user["password_hash"], data.get("password", "")):
        return jsonify({"message": "Invalid email or password"}), 401
    token = encode_token({"id": user["id"], "role": user["role"], "exp": time.time() + 7 * 86400})
    return jsonify({"token": token, "user": user_response(user)})


@app.get("/api/auth/me")
@login_required
def me():
    return jsonify({"user": user_response(g.user)})


@app.put("/api/auth/profile")
@login_required
def update_profile():
    data = request.get_json(force=True)
    preferences = json.dumps(data.get("preferences", parse_json_field(g.user["preferences"], {})))
    name = data.get("name", g.user["name"])
    execute("update users set name = ?, preferences = ? where id = ?", (name, preferences, g.user["id"]))
    user = query("select id, name, email, role, preferences, color_analyses from users where id = ?", (g.user["id"],), one=True)
    return jsonify({"user": user_response(user)})


@app.get("/api/products")
def products():
    params = []
    where = []
    search = request.args.get("search", "").strip()
    for key, column in [("category", "category"), ("color", "color"), ("gender", "gender"), ("occasion", "occasion"), ("season", "season")]:
        value = request.args.get(key, "").strip()
        if value:
            where.append(f"lower({column}) like ?")
            params.append(f"%{value.lower()}%")
    if search:
        where.append("(lower(name) like ? or lower(description) like ? or lower(tags) like ?)")
        params += [f"%{search.lower()}%"] * 3
    sql = "select * from products"
    if where:
        sql += " where " + " and ".join(where)
    sort = request.args.get("sort", "rating")
    sql += {
        "priceAsc": " order by price asc",
        "priceDesc": " order by price desc",
        "newest": " order by id desc",
        "rating": " order by rating desc"
    }.get(sort, " order by rating desc")
    sql += " limit ?"
    params.append(min(int(request.args.get("limit", 48)), 100))
    items = [product_response(row) for row in query(sql, params)]
    return jsonify({"items": items, "total": len(items), "page": 1, "pages": 1})


@app.get("/api/products/<int:product_id>")
def product_detail(product_id):
    product = query("select * from products where id = ?", (product_id,), one=True)
    if not product:
        return jsonify({"message": "Product not found"}), 404
    return jsonify(product_response(product))


@app.post("/api/products/ai/visual-search")
def visual_search():
    filename = (request.files.get("image").filename if request.files.get("image") else "").lower()
    category = "Sarees" if "saree" in filename else "Shoes" if "shoe" in filename else "Dresses" if "dress" in filename else ""
    color = random.choice(["Emerald Green", "Royal Blue", "Burgundy", "Navy Blue", "Black"])
    items = [product_response(row) for row in query(
        "select * from products where lower(color) like ? or lower(category) like ? order by rating desc limit 36",
        (f"%{color.lower()}%", f"%{category.lower()}%")
    )]
    return jsonify({"detected": {"dominantColor": color, "category": category or "Fashion", "pattern": "Solid", "confidence": 0.78}, "items": items})


@app.post("/api/ai/color-analysis")
def color_analysis():
    analysis = color_analysis_result()
    user = current_user()
    if user:
        analyses = parse_json_field(user["color_analyses"], [])
        analyses.append(analysis)
        execute("update users set color_analyses = ? where id = ?", (json.dumps(analyses), user["id"]))
    return jsonify(analysis)


@app.post("/api/chat")
def chat():
    data = request.get_json(silent=True) or {}
    message = data.get("message", "fashion advice")
    items = [product_response(row) for row in query("select * from products order by rating desc limit 8")]
    return jsonify({
        "reply": f"FashionBot: For '{message}', try a balanced outfit with rich colors like Emerald Green, Royal Blue or Burgundy. I found catalog pieces that can match.",
        "products": items
    })


@app.get("/api/recommendations/color/<color>")
def color_products(color):
    items = [product_response(row) for row in query("select * from products where lower(color) like ? limit 80", (f"%{color.lower()}%",))]
    grouped = {}
    for item in items:
        grouped.setdefault(item["category"], []).append(item)
    return jsonify({"color": color, "grouped": grouped, "items": items})


@app.get("/api/recommendations/outfits")
def outfits():
    occasion = request.args.get("occasion", "Casual")
    colors = ["Navy Blue", "Emerald Green", "Burgundy"]
    rows = [product_response(row) for row in query("select * from products order by rating desc limit 80")]
    outfits_data = []
    for color in colors:
        picks = [p for p in rows if p["color"] == color][:5] or rows[:5]
        outfits_data.append({"title": f"{color} {occasion} Outfit", "weather": "Clear", "color": color, "items": picks})
    return jsonify({"weather": {"condition": "Clear", "temp": 28}, "outfits": outfits_data})


@app.get("/api/recommendations/weather")
def weather_recommendations():
    items = [product_response(row) for row in query("select * from products where season in ('Summer','Rainy','Winter') order by rating desc limit 30")]
    return jsonify({"weather": {"condition": "Clear", "temp": 28, "source": "demo"}, "tags": ["comfortable"], "preferredColors": [], "items": items})


@app.post("/api/orders/checkout")
def checkout():
    user = current_user()
    data = request.get_json(force=True)
    items = data.get("items", [])
    total = 0
    order_items = []
    for item in items:
        product = query("select id, price from products where id = ?", (str(item.get("product")).replace("demo-", ""),), one=True)
        if product:
            qty = int(item.get("quantity", 1))
            total += product["price"] * qty
            order_items.append({"product": product["id"], "quantity": qty, "price": product["price"]})
    cur = execute("insert into orders(user_id, items, total, status) values(?,?,?,?)", (user["id"] if user else None, json.dumps(order_items), total, "Placed"))
    return jsonify({"_id": cur.lastrowid, "total": total, "status": "Placed"}), 201


@app.get("/api/orders/mine")
def my_orders():
    user = current_user()
    if not user:
        return jsonify([])
    return jsonify(query("select id as _id, total, status, created_at from orders where user_id = ? order by id desc", (user["id"],)))


@app.get("/api/admin/stats")
@admin_required
def admin_stats():
    return jsonify({
        "users": query("select count(*) c from users", one=True)["c"],
        "products": query("select count(*) c from products", one=True)["c"],
        "orders": query("select count(*) c from orders", one=True)["c"],
        "revenue": query("select coalesce(sum(total),0) c from orders", one=True)["c"]
    })


@app.get("/api/admin/users")
@admin_required
def admin_users():
    return jsonify(query("select id as _id, name, email, role from users order by id desc"))


@app.route("/", defaults={"path": ""})
@app.route("/<path:path>")
def serve_frontend(path):
    target = FRONTEND_DIST / path
    if path and target.exists():
        return send_from_directory(FRONTEND_DIST, path)
    return send_from_directory(FRONTEND_DIST, "index.html")


if __name__ == "__main__":
    port = int(os.getenv("PORT", "5000"))
    app.run(host="127.0.0.1", port=port, debug=False)
