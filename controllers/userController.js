const asyncHandler = require("express-async-handler");
const UserService = require("../services/userService");
const { success } = require("../utils/response");
// GET all users
exports.getUsers = asyncHandler(async (req, res) => {
  const users = await UserService.getAllUsers(req.query);
  res
    .status(200)
    .json(success("Users fetched successfully", users.length, users));
});

// GET one user
exports.getUser = asyncHandler(async (req, res) => {
  const user = await UserService.getUserById(req.params.id);
  res.status(200).json(success("User fetched successfully", user));
});

// CREATE user
exports.createUser = asyncHandler(async (req, res) => {
  const user = await UserService.createUser(req.body);
  res.status(201).json(success("User created successfully", user));
});

// UPDATE user
exports.updateUser = asyncHandler(async (req, res) => {
  const user = await UserService.updateUser(req.params.id, req.body);
  res.status(200).json();
});

// DELETE user
exports.deleteUser = asyncHandler(async (req, res, next) => {
  await UserService.deleteUser(req.params.id);
  res.status(200).json(success("User deleted successfully", null));
});
