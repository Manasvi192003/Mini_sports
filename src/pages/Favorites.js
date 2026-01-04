import { useEffect, useState } from "react";
import api from "../api";

function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchFavorites = async () => {
    try {
      const res = await api.get("/favorites");
      setFavorites(res.data);
    } catch (err) {
      setError("Failed to load favorites");
    } finally {
      setLoading(false);
    }
  };

  const removeFavorite = async (matchId) => {
    try {
      await api.delete(`/favorites/${matchId}`);
      setFavorites(favorites.filter(f => f.id !== matchId));
    } catch {
      alert("Failed to remove favorite");
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  if (loading) return <p>Loading favorites...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h2>⭐ My Favorites</h2>

      {favorites.length === 0 ? (
        <p>No favorites added yet</p>
      ) : (
        favorites.map(match => (
          <div
            key={match.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px"
            }}
          >
            <h4>{match.sport} - {match.league}</h4>
            <p>{match.team_a} vs {match.team_b}</p>
            <button onClick={() => removeFavorite(match.id)}>
              ❌ Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Favorites;
