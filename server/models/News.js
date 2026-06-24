const mongoose = require("mongoose");

const newsSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [200, "Title cannot exceed 200 characters"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
    imageUrl: {
      type: String,
      required: [true, "Image URL is required"],
    },
    category: {
      type: String,
      enum: [
        "Technology",
        "Health",
        "Sports",
        "Finance",
        "Education",
        "Environment",
        "Government",
        "General",
      ],
      default: "General",
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt
  }
);

// Index for fast text search
newsSchema.index({ title: "text", description: "text" });

module.exports = mongoose.model("News", newsSchema);
