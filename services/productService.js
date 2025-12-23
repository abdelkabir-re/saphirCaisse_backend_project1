const fs = require("fs");
const path = require("path");
const db = require("../models");
const ApiError = require("../utils/apiError");
const { uploadSingleImage } = require("../middlewares/uploadImageMiddleware");
const asyncHandler = require("express-async-handler");
const { v4: uuidv4 } = require("uuid");
const sharp = require("sharp");
const { Op, Sequelize } = require("sequelize");

// Upload single image for product
const uploadProductImage = uploadSingleImage("image");

// Resize image middleware
const resizeImage = asyncHandler(async (req, res, next) => {
  if (req.file) {
    const filename = `product-${uuidv4()}-${Date.now()}.jpeg`;
    await sharp(req.file.buffer)
      .resize(300, 300)
      .toFormat("jpeg")
      .jpeg({ quality: 90 })
      .toFile(`uploads/products/${filename}`);
    req.body.image = filename;
  }
  next();
});

class ProductService {
  async getAllProducts(data) {
    const { search } = data;

    let where = {};

    if (search) {
      const s = `%${search}%`;

      where = {
        [Op.or]: [
          { designation: { [Op.like]: s } },

          // CAST prix_vente to TEXT so LIKE works
          Sequelize.where(
            Sequelize.cast(Sequelize.col("Product.prix_vente"), "CHAR"),
            { [Op.like]: s }
          ),

          // CAST prix_achat to TEXT
          Sequelize.where(
            Sequelize.cast(Sequelize.col("Product.prix_achat"), "CHAR"),
            { [Op.like]: s }
          ),

          // Search in category name
          { "$Category.name$": { [Op.like]: s } },
        ],
      };
    }

    return await db.Product.findAll({
      where,
      include: [
        {
          model: db.Category,
          required: false,
        },
      ],
      order: [["createdAt", "DESC"]],
    });
  }

  async getProductById(id) {
    const product = await db.Product.findByPk(id, { include: db.Category });
    if (!product) throw new ApiError("Product not found", 404);
    return product;
  }

  async createProduct(data) {
    return await db.Product.create(data);
  }

  async updateProduct(id, data) {
    const product = await db.Product.findByPk(id);
    if (!product) throw new ApiError("Product not found", 404);

    // Delete old image if new one uploaded
    if (data.image && product.image) {
      const oldPath = path.join(
        __dirname,
        "../uploads/products",
        product.image
      );
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }

    await product.update(data);
    return product;
  }

  async deleteProduct(id) {
    const product = await db.Product.findByPk(id);
    if (!product) throw new ApiError("Product not found", 404);

    if (product.image) {
      const filePath = path.join(
        __dirname,
        "../uploads/products",
        product.image
      );
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await product.destroy();
    return true;
  }
}

module.exports = {
  uploadProductImage,
  resizeImage,
  ProductService: new ProductService(),
};
