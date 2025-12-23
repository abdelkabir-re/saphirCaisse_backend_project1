const asyncHandler = require("express-async-handler");
const { ProductService } = require("../services/productService");
const { success } = require("../utils/response");

// GET all products
exports.getProducts = asyncHandler(async (req, res) => {
  const products = await ProductService.getAllProducts(req.query);
  res
    .status(200)
    .json(success("Products fetched successfully", products.length, products));
});

// GET single product
exports.getProduct = asyncHandler(async (req, res) => {
  const product = await ProductService.getProductById(req.params.id);
  res.status(200).json(success("Product fetched successfully", product));
});

// CREATE product
exports.createProduct = asyncHandler(async (req, res) => {
  const product = await ProductService.createProduct(req.body);
  res.status(201).json(success("Product created successfully", product));
});

// UPDATE product
exports.updateProduct = asyncHandler(async (req, res) => {
  const product = await ProductService.updateProduct(req.params.id, req.body);
  res.status(200).json(success("Product updated successfully", product));
});

// DELETE product
exports.deleteProduct = asyncHandler(async (req, res) => {
  await ProductService.deleteProduct(req.params.id);
  res.status(200).json(success("Product deleted successfully", null));
});
