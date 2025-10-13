const mongoose = require("mongoose");
const User = require("./userModel");

const handymanSchema = new mongoose.Schema({
  skills: [String],
  experienceYears: Number,
  availability: { type: Boolean, default: true },
});

const Handyman = User.discriminator("handyman", handymanSchema);
module.exports = Handyman;
