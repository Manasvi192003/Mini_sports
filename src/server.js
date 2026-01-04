require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path"); // ✅ MISSING IMPORT (FIXED)

// ROUTES
const authRoutes = require("./auth.routes");
const matchRoutes = require("./match.routes");
const favoriteRoutes = require("./favorite.routes");
const cricketRoutes = require("./routes/cricket.routes");

const app = express();

/* ✅ MIDDLEWARE */
app.use(cors());
app.use(express.json());

/* ✅ STATIC IMAGES */
app.use(
  "/images",
  express.static(path.join(__dirname, "../public/images"))
);

/* ✅ API ROUTES */
app.use("/auth", authRoutes);
app.use("/matches", matchRoutes);
app.use("/favorites", favoriteRoutes);
app.use("/sports/cricket", cricketRoutes);

/* ✅ HEALTH CHECK */
app.get("/", (req, res) => {
  res.send("Mini Sports Backend Running");
});

/* ✅ START SERVER */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});


