const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/recipes", require("./routes/recipeRoutes")); // ✅ FIXED

const Recipe = require("./models/Recipe"); // ✅ FIXED

app.get("/api/recipes/category/:categoryName", async (req, res) => {
  try {
    const categoryName = req.params.categoryName;

    const items = await Recipe.find({ category: categoryName });

    res.json(items);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});