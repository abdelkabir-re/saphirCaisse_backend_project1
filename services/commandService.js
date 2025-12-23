const db = require("../models");
const ApiError = require("../utils/apiError");
const { Op, Sequelize } = require("sequelize");

class CommandService {
  // Get all commands with related client, livreur, and product

  async getAllCommands(keyword = {}) {
    let where = {};

    if (keyword.search) {
      const search = `%${keyword.search.trim()}%`;

      console.log("Searching by:", keyword.search);

      where = {
        [Op.or]: [
          { status: { [Op.like]: search } },

          // search by client name
          Sequelize.where(Sequelize.col("client.name"), { [Op.like]: search }),

          // search by livreur name
          Sequelize.where(Sequelize.col("livreur.name"), { [Op.like]: search }),

          // search by product name
          Sequelize.where(Sequelize.col("Product.designation"), {
            [Op.like]: search,
          }),
        ],
      };
    }

    return await db.Command.findAll({
      where,
      include: [
        { model: db.User, as: "client", required: false },
        { model: db.User, as: "livreur", required: false },
        { model: db.Product, required: false },
      ],
    });
  }

  // Get one command by ID
  async getCommandById(id) {
    const command = await db.Command.findByPk(id, {
      include: [
        { model: db.User, as: "client" },
        { model: db.User, as: "livreur" },
        { model: db.Product },
      ],
    });
    if (!command) throw new ApiError("Command not found", 404);
    return command;
  }

  // Create command (prix calculated automatically in model hook)
  async createCommand(data) {
    return await db.Command.create(data);
  }

  // Update command
  async updateCommand(id, data) {
    const command = await db.Command.findByPk(id);
    if (!command) throw new ApiError("Command not found", 404);
    await command.update(data);
    return command;
  }

  // Delete command
  async deleteCommand(id) {
    const command = await db.Command.findByPk(id);
    if (!command) throw new ApiError("Command not found", 404);
    await command.destroy();
    return true;
  }
}

module.exports = new CommandService();
