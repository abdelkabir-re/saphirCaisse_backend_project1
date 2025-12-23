const db = require("../models");
const ApiError = require("../utils/apiError");
const bcrypt = require("bcryptjs");
const { Op } = require("sequelize");

class UserService {
  async getAllUsers(data) {
    const { search, role } = data;

    // Dynamic WHERE conditions
    const where = {};

    // Filter by role if provided
    if (role) {
      where.role = role;
    }

    // Search across fields
    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
        { telephone: { [Op.like]: `%${search}%` } },
        { lieu: { [Op.like]: `%${search}%` } },
      ];
    }

    return await db.User.findAll({
      where,
      attributes: { exclude: ["password"] }, // Optional
      order: [["createdAt", "DESC"]],
    });
  }

  async getUserById(id) {
    const user = await db.User.findByPk(id);
    if (!user) throw new ApiError("User not found", 404);
    return user;
  }

  async createUser(data) {
    const existing = await db.User.findOne({ where: { email: data.email } });
    if (existing) throw new ApiError("Email already exists", 400);

    if (data.password) {
      data.password = await bcrypt.hash(String(data.password), 10);
    }

    return await db.User.create(data);
  }

  async updateUser(id, data) {
    const user = await db.User.findByPk(id);
    if (!user) throw new ApiError("User not found", 404);

    if (data.password) {
      data.password = await bcrypt.hash(String(data.password), 10);
    }

    await user.update(data);
    return user;
  }

  async deleteUser(id) {
    const user = await db.User.findByPk(id);
    if (!user) throw new ApiError("User not found", 404);
    await user.destroy();
    return true;
  }
}

module.exports = new UserService();
