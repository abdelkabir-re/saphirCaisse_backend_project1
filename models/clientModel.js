const mongoose = require("mongoose");
const User = require("./userModel");

const clientSchema = new mongoose.Schema({
  address: String,
  preferredService: String
});

const Client = User.discriminator("client", clientSchema);
module.exports = Client;
