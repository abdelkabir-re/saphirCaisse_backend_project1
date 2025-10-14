const express = require("express");
const router = express.Router();

const {
  createUserValidator,
  updateUserValidator,
  getUserValidator,
  deleteUserValidator,
  getUsersValidator
}=require('../utils/validators/userValidator')

const {
  createUser,
  updateUser,
  getUser,
  getUsers,
  deleteUser,
  uploadCinImages,
  resizeCinImages,
  validateHandymanFields,
} = require("../services/userService");

// Create user
router.route("/").post(uploadCinImages,createUserValidator,resizeCinImages, validateHandymanFields, createUser);

// Get all users with pagination and filtering
router.route("/").get(getUsersValidator, getUsers);

// Get user by ID
router.route("/:id").get(getUserValidator, getUser);

// Update user
router.route("/:id").put(updateUserValidator, updateUser);

// Delete user
router.route("/:id").delete(deleteUserValidator, deleteUser);

module.exports = router;
