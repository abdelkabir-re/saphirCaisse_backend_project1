const mongoose = require("mongoose");

const options = { discriminatorKey: "role", timestamps: true };

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    phone: String,
    role: {
      type: String,
      enum: ["client", "handyman", "admin"],
      // default: "client",
    },
  },
  options
);

// Hide password when converting to JSON
// userSchema.methods.toJSON = function () {
//   const obj = this.toObject();
//   delete obj.password;
//   return obj;
// };

const User = mongoose.model("User", userSchema);
module.exports = User;
