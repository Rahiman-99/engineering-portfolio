
const express = require("express");

const app = express();

const PORT = 3000;

// Middleware: Parse incoming JSON request bodies
app.use(express.json());

// Health-check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Nexus API is running",
  });
});

// Start the HTTP server
app.listen(PORT, () => {
  console.log(`Nexus API running on http://localhost:${PORT}`);
});
