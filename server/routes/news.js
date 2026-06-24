const express = require("express");
const router = express.Router();
const {
  getAllNews,
  getNewsById,
  createNews,
  updateNews,
  deleteNews,
  getCategories,
} = require("../controllers/newsController");

// GET /api/news/categories  — must be defined BEFORE /:id
router.get("/categories", getCategories);

// GET  /api/news         - fetch all news (supports ?page=1&limit=10&search=&category=)
// POST /api/news         - create a new article
router.route("/").get(getAllNews).post(createNews);

// GET    /api/news/:id   - fetch single article
// PUT    /api/news/:id   - update article
// DELETE /api/news/:id   - delete article
router.route("/:id").get(getNewsById).put(updateNews).delete(deleteNews);

module.exports = router;
