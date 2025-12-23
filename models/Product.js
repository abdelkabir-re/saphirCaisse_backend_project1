module.exports = (sequelize, DataTypes) => {
  const Product = sequelize.define(
    "Product",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      designation: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      category_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "categories",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "SET NULL",
      },
      quantity: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      prix_achat: {
        type: DataTypes.FLOAT,
        allowNull: false,
      },
      prix_vente: {
        type: DataTypes.FLOAT,
        allowNull: false,
      },
      image: {
        type: DataTypes.STRING,
        allowNull: true,
        get() {
          const rawValue = this.getDataValue("image");
          if (!rawValue) return null;

          // base URL (you can move this to env)
          return `${process.env.BASE_URL}/products/${rawValue}`;
        },
      },
    },
    {
      tableName: "products",
      timestamps: true,
    }
  );

  return Product;
};
