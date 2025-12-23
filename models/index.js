const Sequelize = require("sequelize");
const sequelize = require("../config/sequelize");

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Load models
db.User = require("./User")(sequelize, Sequelize);
db.Category = require("./Category")(sequelize, Sequelize);
db.Product = require("./Product")(sequelize, Sequelize);
db.Command = require("./Command")(sequelize, Sequelize);

// Define associations
db.Category.hasMany(db.Product, { foreignKey: "category_id" });
db.Product.belongsTo(db.Category, { foreignKey: "category_id" });

// User -> Command
db.User.hasMany(db.Command, { foreignKey: "client_id", as: "clientCommands" });
db.User.hasMany(db.Command, {
  foreignKey: "livreur_id",
  as: "livreurCommands",
});

// Product -> Command
db.Product.hasMany(db.Command, { foreignKey: "product_id" });

// Command belongsTo
db.Command.belongsTo(db.User, { foreignKey: "client_id", as: "client" });
db.Command.belongsTo(db.User, { foreignKey: "livreur_id", as: "livreur" });
db.Command.belongsTo(db.Product, { foreignKey: "product_id" });
module.exports = db;
