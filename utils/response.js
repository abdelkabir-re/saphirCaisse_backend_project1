module.exports = {
  success: (message, totalItems = null, data = null) => ({
    status: "success",
    message,
    totalItems,
    data,
  }),
};
