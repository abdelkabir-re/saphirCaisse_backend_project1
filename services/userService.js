const bcrypt = require("bcryptjs");
const asyncHandler = require("express-async-handler");
const Client = require("../models/clientModel");
const Handyman = require("../models/handymanModel");
const ApiError = require("../utils/apiError");

/**
 * Create a new user (client or handyman)
 */
exports.createUser = asyncHandler(async (req, res) => {
  const { name, email, password, role, ...customFields } = req.body;

  // check if user exists
  const existing =
    (await Client.findOne({ email })) || (await Handyman.findOne({ email }));
  if (existing) {
    next(new ApiError("Email already registered", 404));
  }

  // hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  let user;

  if (role === "handyman") {
    user = await Handyman.create({
      name,
      email,
      password: hashedPassword,
      role,
      ...customFields,
    });
  } else {
    // Default: client
    user = await Client.create({
      name,
      email,
      password: hashedPassword,
      role: "client",
      ...customFields,
    });
  }

  res.status(201).json({
    message: `${user.role} created successfully`,
    user,
  });
});
