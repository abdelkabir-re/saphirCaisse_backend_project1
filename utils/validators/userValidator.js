const validatorMiddleware=require('../../middlewares/validatorMiddleware')
const {check, param}=require('express-validator')
const Admin=require('../../models/adminModel')
const Client=require('../../models/clientModel')
const Handyman=require('../../models/handymanModel')
const User=require('../../models/userModel')

exports.createUserValidator=[
    check("name")
    .notEmpty()
    .withMessage("name required")
    .isLength({ min: 3 })
    .withMessage("Too short User name")
    .isLength({ max: 32 })
    .withMessage("Too long User name"),
  check("email")
    .notEmpty()
    .withMessage("Email required")
    .isEmail()
    .withMessage("Invalid email address")
    .custom(async (val) => {
      const [admin, client, handyman] = await Promise.all([
        Admin.findOne({ email: val }),
        Client.findOne({ email: val }),
        Handyman.findOne({ email: val }),
      ])
      if (admin || client || handyman) {
        throw new Error("E-mail already in use")
      }
      return true
    }),
  check("password")
    .notEmpty()
    .withMessage("Password required")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
  check("role")
    .notEmpty()
    .withMessage("Role required")
    .isIn(["client", "admin", "handyman"])
    .withMessage("Role must be one of: client, admin, handyman"),
//  check("phone")
//     .notEmpty()
//     .isMobilePhone(["ar-MA", "ar-SA"])
//     .withMessage(
//       "invalid phone number only accepted Maroc and SA phone number"
//     ),
    
    validatorMiddleware
]

// Update user validator
exports.updateUserValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid user ID format"),
  check("name")
    .optional()
    .isLength({ min: 3 })
    .withMessage("Too short User name")
    .isLength({ max: 32 })
    .withMessage("Too long User name"),
  check("email")
    .optional()
    .isEmail()
    .withMessage("Invalid email address")
    .custom(async (val, { req }) => {
      const [admin, client, handyman] = await Promise.all([
        Admin.findOne({ email: val, _id: { $ne: req.params.id } }),
        Client.findOne({ email: val, _id: { $ne: req.params.id } }),
        Handyman.findOne({ email: val, _id: { $ne: req.params.id } }),
      ])
      if (admin || client || handyman) {
        throw new Error("E-mail already in use")
      }
      return true
    }),
  check("password")
    .optional()
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
  check("phone")
    .optional()
    .isMobilePhone(["ar-MA", "ar-SA"])
    .withMessage("Invalid phone number only accepted Maroc and SA phone number"),
  check("rating")
    .optional()
    .isFloat({ min: 1, max: 5 })
    .withMessage("Rating must be between 1 and 5"),
  validatorMiddleware
]

// Get user by ID validator
exports.getUserValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid user ID format"),
  validatorMiddleware
]

// Delete user validator
exports.deleteUserValidator = [
  param("id")
    .isMongoId()
    .withMessage("Invalid user ID format"),
  validatorMiddleware
]

// Get users validator (for pagination and filtering)
exports.getUsersValidator = [
  check("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Page must be a positive integer"),
  check("limit")
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage("Limit must be between 1 and 100"),
  check("role")
    .optional()
    .isIn(["client", "admin", "handyman"])
    .withMessage("Role must be one of: client, admin, handyman"),
  validatorMiddleware
]