const express = require("express");
const router = express.Router();
const CategoryController = require("../controllers/categoryController");
const {
    uploadCategoryImage,
    resizeImage,
  } = require("../services/categoryService");
  // CRUD routes
router.get("/", CategoryController.getCategories);

router.get("/:id", CategoryController.getCategory);
router.post(
  "/",
  uploadCategoryImage,
  resizeImage,
  CategoryController.createCategory
);

router.put("/:id", CategoryController.updateCategory);
router.delete("/:id", CategoryController.deleteCategory);

module.exports = router;
