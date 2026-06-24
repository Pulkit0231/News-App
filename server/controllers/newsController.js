const News = require("../models/News");

// @desc    Get all news with pagination & search
// @route   GET /api/news
// @access  Public
const getAllNews = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const search = req.query.search || "";
    const category = req.query.category || "";

    // Build filter query
    let filter = { isPublished: true };

    if (search) {
      filter.$text = { $search: search };
    }

    if (category) {
      filter.category = category;
    }

    const [news, total] = await Promise.all([
      News.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .select("-__v"),
      News.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      total,
      page,
      pages: Math.ceil(total / limit),
      limit,
      news,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single news by ID
// @route   GET /api/news/:id
// @access  Public
const getNewsById = async (req, res) => {
  try {
    const news = await News.findById(req.params.id).select("-__v");

    if (!news) {
      return res
        .status(404)
        .json({ success: false, message: "News not found" });
    }

    res.status(200).json({ success: true, news });
  } catch (error) {
    if (error.name === "CastError") {
      return res
        .status(400)
        .json({ success: false, message: "Invalid news ID format" });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create new news article
// @route   POST /api/news
// @access  Public
const createNews = async (req, res) => {
  try {
    const news = await News.create(req.body);
    res.status(201).json({ success: true, news });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update news article
// @route   PUT /api/news/:id
// @access  Public
const updateNews = async (req, res) => {
  try {
    const news = await News.findByIdAndUpdate(req.params.id, req.body, {
      new: true,        // return updated document
      runValidators: true,
    }).select("-__v");

    if (!news) {
      return res
        .status(404)
        .json({ success: false, message: "News not found" });
    }

    res.status(200).json({ success: true, news });
  } catch (error) {
    if (error.name === "CastError") {
      return res
        .status(400)
        .json({ success: false, message: "Invalid news ID format" });
    }
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete news article
// @route   DELETE /api/news/:id
// @access  Public
const deleteNews = async (req, res) => {
  try {
    const news = await News.findByIdAndDelete(req.params.id);

    if (!news) {
      return res
        .status(404)
        .json({ success: false, message: "News not found" });
    }

    res.status(200).json({ success: true, message: "News deleted successfully" });
  } catch (error) {
    if (error.name === "CastError") {
      return res
        .status(400)
        .json({ success: false, message: "Invalid news ID format" });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all unique categories
// @route   GET /api/news/categories
// @access  Public
const getCategories = async (req, res) => {
  try {
    const categories = await News.distinct("category");
    res.status(200).json({ success: true, categories });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getAllNews,
  getNewsById,
  createNews,
  updateNews,
  deleteNews,
  getCategories,
};
