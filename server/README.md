# 📰 News Backend API

A RESTful API built with **Node.js**, **Express**, and **MongoDB** to serve news articles for your frontend.

---

## 📁 Project Structure

```
news-backend/
├── config/
│   └── db.js                  # MongoDB connection
├── controllers/
│   └── newsController.js      # Business logic for all routes
├── middleware/
│   └── errorMiddleware.js     # 404 & global error handler
├── models/
│   └── News.js                # Mongoose schema/model
├── routes/
│   └── news.js                # Express router
├── .env.example               # Environment variable template
├── .gitignore
├── package.json
├── seed.js                    # Populates DB with 30 sample articles
└── server.js                  # App entry point
```

---

## ⚡ Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
# Edit .env — set your MONGO_URI if not using localhost
```

### 3. Seed the database
```bash
npm run seed
```

### 4. Start the server
```bash
# Development (auto-reload)
npm run dev

# Production
npm start
```

Server runs at **http://localhost:5000**

---

## 🔗 API Endpoints

| Method | Endpoint              | Description                          |
|--------|-----------------------|--------------------------------------|
| GET    | `/api/news`           | Get all news (paginated)             |
| GET    | `/api/news/:id`       | Get a single article by ID           |
| POST   | `/api/news`           | Create a new article                 |
| PUT    | `/api/news/:id`       | Update an article                    |
| DELETE | `/api/news/:id`       | Delete an article                    |
| GET    | `/api/news/categories`| List all unique categories           |

---

## 🔍 Query Parameters (GET /api/news)

| Parameter  | Type   | Default | Description                      |
|------------|--------|---------|----------------------------------|
| `page`     | number | 1       | Page number                      |
| `limit`    | number | 10      | Articles per page (max suggested: 30) |
| `search`   | string | —       | Full-text search on title & description |
| `category` | string | —       | Filter by category               |

**Example:**
```
GET /api/news?page=1&limit=6&category=Technology
GET /api/news?search=energy&limit=5
```

---

## 📦 Request Body (POST / PUT)

```json
{
  "title": "Breaking News Title",
  "description": "Full article description here.",
  "imageUrl": "https://example.com/image.jpg",
  "category": "Technology",
  "isPublished": true
}
```

**Valid categories:** `Technology`, `Health`, `Sports`, `Finance`, `Education`, `Environment`, `Government`, `General`

---

## 📊 Response Format

```json
{
  "success": true,
  "total": 30,
  "page": 1,
  "pages": 3,
  "limit": 10,
  "news": [
    {
      "_id": "665abc123def456",
      "title": "...",
      "description": "...",
      "imageUrl": "...",
      "category": "Technology",
      "isPublished": true,
      "createdAt": "2024-06-01T10:00:00.000Z",
      "updatedAt": "2024-06-01T10:00:00.000Z"
    }
  ]
}
```

---

## 🌐 Connecting from Frontend

```javascript
// Fetch all news
const res = await fetch("http://localhost:5000/api/news?limit=10&page=1");
const data = await res.json();

// Fetch single article
const res = await fetch(`http://localhost:5000/api/news/${id}`);
const { news } = await res.json();
```

---

## 🛠️ Tech Stack

- **Node.js** — Runtime
- **Express** — Web framework
- **MongoDB + Mongoose** — Database & ODM
- **CORS** — Cross-origin support
- **dotenv** — Environment config
