"use strict";

const faker = require("@faker-js/faker").faker;

module.exports = {
  async up(queryInterface, Sequelize) {
    const roles = ["admin", "client", "livreur"];

    const users = [];

    for (let i = 0; i < 20; i++) {
      users.push({
        name: faker.person.fullName(),
        email: faker.internet.email().toLowerCase(),
        password: faker.internet.password({ length: 10 }), // you can hash later
        telephone: faker.phone.number("+2126########"),
        lieu: faker.location.city(),
        role: roles[Math.floor(Math.random() * roles.length)],
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }

    return queryInterface.bulkInsert("users", users);
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.bulkDelete("users", null, {});
  },
};
