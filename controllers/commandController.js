const asyncHandler = require("express-async-handler");
const CommandService = require("../services/commandService");
const { success } = require("../utils/response");

// GET all commands
exports.getCommands = asyncHandler(async (req, res) => {
  const commands = await CommandService.getAllCommands(req.query);
  res
    .status(200)
    .json(success("Commands fetched successfully", commands.length, commands));
});

// GET one command
exports.getCommand = asyncHandler(async (req, res) => {
  const command = await CommandService.getCommandById(req.params.id);
  res.status(200).json(success("Command fetched successfully", command));
});

// CREATE a command
exports.createCommand = asyncHandler(async (req, res) => {
  const command = await CommandService.createCommand(req.body);
  res.status(201).json(success("Command created successfully", command));
});

// UPDATE a command
exports.updateCommand = asyncHandler(async (req, res) => {
  const command = await CommandService.updateCommand(req.params.id, req.body);
  res.status(200).json(success("Command updated successfully", command));
});

// DELETE a command
exports.deleteCommand = asyncHandler(async (req, res) => {
  await CommandService.deleteCommand(req.params.id);
  res.status(200).json(success("Command deleted successfully", null));
});
