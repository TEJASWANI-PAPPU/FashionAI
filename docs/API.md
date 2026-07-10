# FashionAI API

Base URL: `http://localhost:5000/api`

## Auth

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/auth/register` | Create user and return JWT |
| POST | `/auth/login` | Login and return JWT |
| GET | `/auth/me` | Current user profile |
| PUT | `/auth/profile` | Update preferences |

## Products

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/products` | Catalog with search, category, color, season, occasion, gender, price, sorting |
| GET | `/products/:id` | Product detail |
| POST | `/products` | Admin create product |
| PUT | `/products/:id` | Admin update product |
| DELETE | `/products/:id` | Admin delete product |
| POST | `/products/ai/visual-search` | Upload image and return visually similar products |

## AI

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/ai/color-analysis` | Upload user image and save color analysis |
| POST | `/chat` | FashionBot answer with catalog-aware suggestions |

## Recommendations

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/recommendations/weather?lat=&lon=` | Weather-based product recommendations |
| GET | `/recommendations/outfits?occasion=&lat=&lon=` | Complete outfit suggestions |
| GET | `/recommendations/color/:color` | Products grouped by selected color |

## Orders

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/orders/checkout` | Create order from cart |
| GET | `/orders/mine` | User order history |
| GET | `/orders` | Admin list all orders |

## Admin

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/admin/stats` | Revenue, product, order, user metrics |
| GET | `/admin/users` | Manage users |
