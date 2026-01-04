const express = require("express");
const router = express.Router();
const auth = require("./auth.middleware");
const {
  addFavorite,
  removeFavorite,
  getFavorites
} = require("./favorite.controller");

router.post("/:matchId", auth, addFavorite);
router.delete("/:matchId", auth, removeFavorite);
router.get("/", auth, getFavorites);

module.exports = router;
