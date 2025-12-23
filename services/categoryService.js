const db = require("../models");
const ApiError = require("../utils/apiError");
const { uploadSingleImage } = require("../middlewares/uploadImageMiddleware");
const asyncHandler = require("express-async-handler");
const { v4: uuidv4 } = require("uuid");
const sharp = require("sharp");

//Upload middleware
const uploadCategoryImage = uploadSingleImage("image");

// Resize image middleware
const resizeImage = asyncHandler(async (req, res, next) => {
  if (req.file) {
    const filename = `category-${uuidv4()}-${Date.now()}.jpeg`;

    await sharp(req.file.buffer)
      .resize(300, 300)
      .toFormat("jpeg")
      .jpeg({ quality: 90 })
      .toFile(`uploads/categories/${filename}`);

    req.body.image = filename;
  }
  next();
});

class CategoryService {
  async getAllCategories() {
    return await db.Category.findAll();
  }

  async getCategoryById(id) {
    const category = await db.Category.findByPk(id);
    if (!category) throw new ApiError("Category not found", 404);
    return category;
  }

  async createCategory(data) {
    return await db.Category.create(data);
  }

  async updateCategory(id, data) {
    const category = await db.Category.findByPk(id);
    if (!category) throw new ApiError("Category not found", 404);

    await category.update(data);
    return category;
  }

  async deleteCategory(id) {
    const category = await db.Category.findByPk(id);
    if (!category) throw new ApiError("Category not found", 404);

    await category.destroy();
    return true;
  }
}

module.exports = {
  uploadCategoryImage,
  resizeImage,
  CategoryService: new CategoryService(),
};
