module.exports = (sequelize, DataTypes) => {
  const Command = sequelize.define(
    "Command",
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

      client_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },

      livreur_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "SET NULL",
      },

      product_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "products",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },

      quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
      },

      prix: {
        type: DataTypes.FLOAT,
        allowNull: false,
        defaultValue: 0, // will calculate automatically
      },

      status: {
        type: DataTypes.ENUM("pending", "in_progress", "completed"),
        allowNull: false,
        defaultValue: "pending",
      },
    },
    {
      tableName: "commands",
      timestamps: true,
    }
  );

  // Hook to calculate price before creating
  Command.beforeCreate(async (command, options) => {
    const Product = sequelize.models.Product;
    const product = await Product.findByPk(command.product_id);
    if (product) {
      command.prix = product.prix_vente * command.quantity;
    }
  });
  // Hook to calculate price before updating
  Command.beforeUpdate(async (command, options) => {
    const Product = sequelize.models.Product;
    const product = await Product.findByPk(command.product_id);
    if (product) {
      command.prix = product.prix_vente * command.quantity;
    }
  });

  return Command;
};
