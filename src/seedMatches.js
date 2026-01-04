require("dotenv").config();
const pool = require("./db");

const seedMatches = async () => {
  try {
    await pool.query("DELETE FROM matches");

    await pool.query(`
      INSERT INTO matches (sport, league, team_a, team_b, start_time)
      VALUES
      ('Cricket', 'IPL', 'CSK', 'MI', NOW() + INTERVAL '1 day'),
      ('Football', 'EPL', 'Arsenal', 'Chelsea', NOW() + INTERVAL '2 days'),
      ('Football', 'La Liga', 'Barcelona', 'Real Madrid', NOW() + INTERVAL '3 days'),
      ('Tennis', 'ATP', 'Nadal', 'Djokovic', NOW() + INTERVAL '4 days')
    `);

    console.log("✅ Matches seeded successfully");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedMatches();
