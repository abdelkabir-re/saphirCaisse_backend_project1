const asyncHandler = require("express-async-handler");
const { CategoryService } = require("../services/categoryService");
const { success } = require("../utils/response");

// GET all categories
exports.getCategories = asyncHandler(async (req, res) => {
  const categories = await CategoryService.getAllCategories();
  res
    .status(200)
    .json(
      success("Categories fetched successfully", categories.length, categories)
    );
});

// GET one category
exports.getCategory = asyncHandler(async (req, res) => {
  const category = await CategoryService.getCategoryById(req.params.id);
  res.status(200).json(success("Category fetched successfully", category));
});

// CREATE category
exports.createCategory = asyncHandler(async (req, res) => {
  const category = await CategoryService.createCategory(req.body);
  res.status(201).json(success("Category created successfully", category));
});

// UPDATE category
exports.updateCategory = asyncHandler(async (req, res) => {
  const category = await CategoryService.updateCategory(
    req.params.id,
    req.body
  );
  res.status(200).json(success("Category updated successfully", category));
});

// DELETE category
exports.deleteCategory = asyncHandler(async (req, res) => {
  await CategoryService.deleteCategory(req.params.id);
  res.status(200).json(success("Category deleted successfully", null));
});
