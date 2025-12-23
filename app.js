// Import Express
const path = require("path");
const express = require("express");
const dotenv = require("dotenv");
const morgan = require("morgan");
const cors = require("cors");

const qs = require("qs");
const sequelize = require("./config/sequelize");

const userRoute = require("./routes/userRoute");
const authRoute = require("./routes/authRoute");
const categoryRoute = require("./routes/categoryRoute");
const productRoute = require("./routes/productRoute");
const commandRoute = require("./routes/commandRoute");

const ApiError = require("./utils/apiError");
const globalError = require("./middlewares/errorMiddlewar");
dotenv.config({ path: "config.env" });

const app = express();

// Middleware (to parse JSON)
app.use(express.json());
sequelize.authenticate().then(() => console.log("MySQL Connected"));

app.set("query parser", (str) => qs.parse(str));

app.use(express.static(path.join(__dirname, "uploads")));
// CORS middleware
app.use(
  cors({
    origin: "http://localhost:5173", // only allow frontend
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true, // allow cookies or headers with tokens
  })
);

//Mount routes
app.use("/api/v1/auth", authRoute);
app.use("/api/v1/users", userRoute);
app.use("/api/v1/categories", categoryRoute);
app.use("/api/v1/products", productRoute);
app.use("/api/v1/commands", commandRoute);

app.all(/.*/, (req, res, next) => {
  next(new ApiError(`Can't find this route: ${req.originalUrl}`, 404));
});

//Global error handling middleware for express(about routing and  middleware)
app.use(globalError);

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
  console.log(`mode:${process.env.NODE_ENV}`);
}

module.exports = app;

// Start the server
// const PORT = process.env.PORT;
// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });
