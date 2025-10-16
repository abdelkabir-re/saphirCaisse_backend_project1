// Import Express
const path = require("path");
const express = require("express");
const dotenv = require("dotenv");
const morgan = require("morgan");
const qs = require("qs");

const userRoute = require("./routes/userRoute");
const ApiError = require("./utils/apiError");
const globalError = require("./middlewares/errorMiddlewar");
const dbConnection = require("./config/database");
dotenv.config({ path: "config.env" });

// connect with database
dbConnection();

const app = express();

// Middleware (to parse JSON)
app.use(express.json());

app.set("query parser", (str) => qs.parse(str));

app.use(express.static(path.join(__dirname, "uploads")));

//Mount routes
app.use("/api/v1/users", userRoute);

app.all(/.*/, (req, res, next) => {
  next(new ApiError(`Can't find this route: ${req.originalUrl}`, 404));
});

//Global error handling middleware for express(about routing and  middleware)
app.use(globalError);

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
  console.log(`mode:${process.env.NODE_ENV}`);
}

// Start the server
const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
