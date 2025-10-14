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

// 3. Validate handyman-specific fields
exports.validateHandymanFields = asyncHandler(async (req, res, next) => {
  if (req.body.role === "handyman") {
    if (!req.body.recto || !req.body.verso) {
      return next(new ApiError("For handyman role, both recto and verso CIN images are required", 400));
    }
    
    // Validate rating if provided
    if (req.body.rating !== undefined) {
      const rating = Number(req.body.rating);
      if (isNaN(rating) || rating < 1 || rating > 5) {
        return next(new ApiError("Rating must be a number between 1 and 5", 400));
      }
    }
  }
  next();
});

// 4. Create user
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

// 5. Get user by ID
exports.getUser = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  
  const user = await User.findById(id);
  if (!user) {
    return next(new ApiError("User not found", 404));
  }

  res.status(200).json({
    status: "success",
    data: user,
  });
});

// 6. Get all users with pagination and filtering
exports.getUsers = asyncHandler(async (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;
  const { role } = req.query;

  // Build filter object
  const filter = {};
  if (role) {
    filter.role = role;
  }

  const users = await User.find(filter)
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });

  const totalUsers = await User.countDocuments(filter);
  const totalPages = Math.ceil(totalUsers / limit);

  res.status(200).json({
    status: "success",
    results: users.length,
    pagination: {
      currentPage: page,
      totalPages,
      totalUsers,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    },
    data: users,
  });
});

// 7. Update user
exports.updateUser = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const { name, email, password, phone, rating, ...otherFields } = req.body;

  // Check if user exists
  const user = await User.findById(id);
  if (!user) {
    return next(new ApiError("User not found", 404));
  }

  // Prepare update data
  const updateData = { ...otherFields };
  
  if (name) updateData.name = name;
  if (email) updateData.email = email;
  if (phone) updateData.phone = phone;
  
  // Hash password if provided
  if (password) {
    updateData.password = await bcrypt.hash(password, 10);
  }

  // Handle rating for handyman
  if (user.role === "handyman" && rating !== undefined) {
    updateData.rating = rating;
  }

  // Update user based on role
  let updatedUser;
  if (user.role === "handyman") {
    updatedUser = await Handyman.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });
  } else if (user.role === "client") {
    updatedUser = await Client.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });
  } else {
    updatedUser = await Admin.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });
  }

  res.status(200).json({
    status: "success",
    message: "User updated successfully",
    data: updatedUser,
  });
});

// 8. Delete user
exports.deleteUser = asyncHandler(async (req, res, next) => {
  const { id } = req.params;

  const user = await User.findById(id);
  if (!user) {
    return next(new ApiError("User not found", 404));
  }

  // Delete user based on role
  if (user.role === "handyman") {
    await Handyman.findByIdAndDelete(id);
  } else if (user.role === "client") {
    await Client.findByIdAndDelete(id);
  } else {
    await Admin.findByIdAndDelete(id);
  }

  res.status(200).json({
    status: "success",
    message: "User deleted successfully",
  });
});
