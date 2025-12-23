const express = require("express");
const router = express.Router();
const CommandController = require("../controllers/commandController");

// CRUD routes for commands
router.get("/", CommandController.getCommands); // Get all commands
router.get("/:id", CommandController.getCommand); // Get one command by ID
router.post("/", CommandController.createCommand); // Create a new command
router.put("/:id", CommandController.updateCommand); // Update a command by ID
router.delete("/:id", CommandController.deleteCommand); // Delete a command by ID

module.exports = router;
