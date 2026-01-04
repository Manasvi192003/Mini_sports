const pool = require("./db");

// Add favorite
exports.addFavorite = async (req, res) => {
  const userId = req.userId;
  const { matchId } = req.params;

  try {
    await pool.query(
      "INSERT INTO favorites (user_id, match_id) VALUES ($1, $2)",
      [userId, matchId]
    );

    res.status(201).json({ message: "Added to favorites" });
  } catch (err) {
    res.status(400).json({ error: "Already in favorites" });
  }
};

// Remove favorite
exports.removeFavorite = async (req, res) => {
  const userId = req.userId;
  const { matchId } = req.params;

  await pool.query(
    "DELETE FROM favorites WHERE user_id=$1 AND match_id=$2",
    [userId, matchId]
  );

  res.json({ message: "Removed from favorites" });
};

// Get all favorites
exports.getFavorites = async (req, res) => {
  const userId = req.userId;

  const result = await pool.query(
    `
    SELECT m.*
    FROM favorites f
    JOIN matches m ON f.match_id = m.id
    WHERE f.user_id = $1
    `,
    [userId]
  );

  res.json(result.rows);
};
