"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert("categories", [
      {
        name: "Electronics",
        image: "electronics.jpg",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Books",
        image: "books.jpg",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Furniture",
        image: "furniture.jpg",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("categories", null, {});
  },
};
