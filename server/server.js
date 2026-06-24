require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const newsRoutes = require("./routes/news");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

// Connect to MongoDB
connectDB();

const app = express();

// ─── Middleware ───────────────────────────────────────────────
app.use(cors());                          // Allow all origins (restrict in prod)
app.use(express.json());                  // Parse JSON request bodies
app.use(express.urlencoded({ extended: true }));

// ─── Health check ─────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "News API is running 🚀",
    version: "1.0.0",
    endpoints: {
      getAllNews: "GET  /api/news",
      getSingleNews: "GET  /api/news/:id",
      createNews: "POST /api/news",
      updateNews: "PUT  /api/news/:id",
      deleteNews: "DELETE /api/news/:id",
      categories: "GET  /api/news/categories",
    },
  });
});

// ─── Routes ───────────────────────────────────────────────────
app.use("/api/news", newsRoutes);

// ─── Error Handling ───────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ─── Start Server ─────────────────────────────────────────────
const PORT = process.env.PORT || 5000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📋 Environment: ${process.env.NODE_ENV || "development"}`);
  });
}

module.exports = app;
