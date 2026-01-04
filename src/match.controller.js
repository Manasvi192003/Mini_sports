const pool = require("./db");

exports.getMatches = async (req, res) => {
  const { sport } = req.query;

  try {
    let query = "SELECT * FROM matches";
    let values = [];

    if (sport) {
      query += " WHERE sport = $1";
      values.push(sport);
    }

    const result = await pool.query(query, values);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
