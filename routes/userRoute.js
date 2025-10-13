const express = require("express");
const router = express.Router();

const { createUser } = require("../services/userService");

router.route("/").post(createUser);

module.exports = router;
