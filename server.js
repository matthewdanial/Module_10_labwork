const express = require("express");
const app = express();

// parse JSON
app.use(express.json());

// home route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to my Rick and Morty microservice app, version 2 deployed by GitHub Actions." });
});

// character routes
let characterRoutes = require('./routes/characterRoutes');
app.use('/api/characters', characterRoutes);

// start server
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});