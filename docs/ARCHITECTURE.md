# Architecture

FashionAI uses a pragmatic service split:

- `frontend`: React SPA for storefront, AI studio, outfit recommendations, FashionBot, dashboard, checkout, and admin.
- `backend`: Express API that owns auth, catalog, orders, admin, chatbot orchestration, weather integration, and persistence.
- `ai`: FastAPI ML service for color analysis and visual search.
- `database`: Seed generator and database design notes.

## Request Flow

```mermaid
flowchart LR
  Browser["React Frontend"] --> API["Express Backend"]
  API --> Mongo["MongoDB"]
  API --> Weather["OpenWeather API"]
  API --> Chat["OpenAI or Gemini"]
  API --> ML["Python AI Service"]
  ML --> CV["OpenCV + NumPy + Scikit-learn"]
```

## AI Color Analysis

1. User uploads or captures an image.
2. Backend forwards the image to the Python AI service.
3. AI service estimates dominant skin region color, undertone, contrast, and seasonal palette.
4. A 200-color palette is ranked by suitability score.
5. Backend stores the result in the user profile.
6. Recommendations combine color scores, weather tags, occasion, and catalog inventory.

## Visual Search

1. User uploads or captures a clothing image.
2. AI service estimates color, pattern, and category.
3. Backend queries MongoDB for similar products.
4. Frontend shows matching catalog items.
