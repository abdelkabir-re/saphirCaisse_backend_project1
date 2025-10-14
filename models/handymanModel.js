const mongoose = require("mongoose");
const User = require("./userModel");

const handymanSchema = new mongoose.Schema({
  skills: [String],
  experienceYears: Number,
  availability: { type: Boolean, default: true },
  rating: { type: Number, min: 1, max: 5, default: 1 },
  cinImages: {
    recto: {
      type: String,
      required: true,
    },
    verso: {
      type: String,
      required: true,
    },
  },
});

const Handyman = User.discriminator("handyman", handymanSchema);
module.exports = Handyman;
