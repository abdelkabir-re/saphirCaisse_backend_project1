module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define(
    "User",
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      name: { type: DataTypes.STRING, allowNull: false },
      email: { type: DataTypes.STRING, unique: true, allowNull: false },
      password: { type: DataTypes.STRING, allowNull: false },

      telephone: { type: DataTypes.STRING, allowNull: true },

      lieu: { type: DataTypes.STRING, allowNull: true },

      role: {
        type: DataTypes.ENUM("admin", "client", "livreur"),
        allowNull: false,
        defaultValue: "client",
      },
    },
    {
      tableName: "users",
      timestamps: true,
    }
  );

  return User;
};
