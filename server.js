// Import Express
const express = require("express");
const dotenv = require("dotenv");

dotenv.config({ path: "config.env" });
const app = express();

// Middleware (to parse JSON)
app.use(express.json());

// Basic route
app.get("/", (req, res) => {
  res.send("Hello from Express ");
});

// Start the server
const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
