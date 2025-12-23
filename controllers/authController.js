const authService = require("../services/authService");
const { success } = require("../utils/response");

module.exports = {
  signup: async (req, res, next) => {
    try {
      const data = await authService.signup(req.body);
      res.json(success("User registered", data));
    } catch (err) {
      next(err);
    }
  },

  login: async (req, res, next) => {
    try {
      const data = await authService.login(req.body);
      res.json(success("Login successful", data));
    } catch (err) {
      next(err);
    }
  },
};
