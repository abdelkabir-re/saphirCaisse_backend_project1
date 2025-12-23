const express = require("express");
const router = express.Router();
const ProductController = require("../controllers/productController");
const {
  uploadProductImage,
  resizeImage,
} = require("../services/productService");

// CRUD routes
router.get("/", ProductController.getProducts);
router.get("/:id", ProductController.getProduct);
router.post(
  "/",
  uploadProductImage,
  resizeImage,
  ProductController.createProduct
);
router.put(
  "/:id",
  uploadProductImage,
  resizeImage,
  ProductController.updateProduct
);
router.delete("/:id", ProductController.deleteProduct);

module.exports = router;
