const express = require("express");
const router = express.Router();
const authMiddleware = require("./auth.middleware");
const { getMatches } = require("./match.controller");

router.get("/", authMiddleware, getMatches);

module.exports = router;
