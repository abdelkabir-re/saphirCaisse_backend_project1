const bcrypt = require("bcryptjs");
const multer = require("multer");
const sharp = require("sharp");
const { v4: uuidv4 } = require("uuid");
const asyncHandler = require("express-async-handler");
const Client = require("../models/clientModel");
const Handyman = require("../models/handymanModel");
const User = require("../models/userModel");
const Admin=require('../models/adminModel')
const ApiError = require("../utils/apiError");

// 1. Setup multer config (outside functions)
const multerStorage = multer.memoryStorage();

const multerFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image")) {
    cb(null, true);
  } else {
    cb(new ApiError("Only images are allowed", 400), false);
  }
};

const upload = multer({ storage: multerStorage, fileFilter: multerFilter });

// Middleware to handle file upload (recto + verso)
exports.uploadCinImages = upload.fields([
  { name: "recto", maxCount: 1 },
  { name: "verso", maxCount: 1 },
]);

// 2. Resize and save images
exports.resizeCinImages = asyncHandler(async (req, res, next) => {
  console.log("resizeCinImages called");
  console.log(req.files)

  if (!req.files) return next();

  // Recto
  if (req.files.recto) {
    const rectoFileName = `CIN-${uuidv4()}-${Date.now()}-recto.jpeg`;
    await sharp(req.files.recto[0].buffer)
      .resize(300, 300)
      .toFormat("jpeg")
      .jpeg({ quality: 90 })
      .toFile(`uploads/cin/${rectoFileName}`);
    req.body.recto = rectoFileName;
  }

  // Verso
  if (req.files.verso) {
    const versoFileName = `CIN-${uuidv4()}-${Date.now()}-verso.jpeg`;
    await sharp(req.files.verso[0].buffer)
      .resize(300, 300)
      .toFormat("jpeg")
      .jpeg({ quality: 90 })
      .toFile(`uploads/cin/${versoFileName}`);
    req.body.verso = versoFileName;
  }

  next();
});

// 3. Create user
exports.createUser = asyncHandler(async (req, res, next) => {
  console.log("createUser called");

  const { name, email, password, role, ...customFields } = req.body;

  // Check existing
  const existing =
    (await Client.findOne({ email })) || (await Handyman.findOne({ email }));
  if (existing) {
    return next(new ApiError("Email already registered", 400));
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  let user;

  if (role === "handyman") {
    user = await Handyman.create({
      name,
      email,
      password: hashedPassword,
      role,
      cinImages: {
        recto: req.body.recto,
        verso: req.body.verso,
      },
      ...customFields,
    });
  } else if (role === "client") {
    user = await Client.create({
      name,
      email,
      password: hashedPassword,
      role,
      ...customFields,
    });
  } else {
    user = await Admin.create({
      name,
      email,
      password: hashedPassword,
      role: "admin",
    });
  }

  res.status(201).json({
    message: `${user.role} created successfully`,
    user,
  });
});
