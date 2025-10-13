const express = require("express");
const router = express.Router();

const {
  createUser,
  uploadCinImages,
  resizeCinImages,
} = require("../services/userService");

router.route("/").post(uploadCinImages, resizeCinImages, createUser);

module.exports = router;
