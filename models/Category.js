module.exports = (sequelize, DataTypes) => {
  const Category = sequelize.define(
    "Category",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },

      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      image: {
        type: DataTypes.STRING,
        allowNull: true,
        get() {
          const rawValue = this.getDataValue("image");
          if (!rawValue) return null;

          // base URL (you can move this to env)
          return `${process.env.BASE_URL}/categories/${rawValue}`;
        },
      },
    },
    {
      tableName: "categories",
      timestamps: true,
    }
  );

  return Category;
};
