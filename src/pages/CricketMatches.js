import { useEffect, useState } from "react";
import api from "../api";
import MatchRow from "../components/MatchRow";

export default function CricketMatches() {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    fetchCricketMatches();
  }, []);

  const fetchCricketMatches = async () => {
    try {
      const res = await api.get("/sports/cricket"); // ✅ FIXED
      setMatches(res.data);
    } catch (err) {
      console.error("Failed to fetch cricket matches", err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white px-8 py-6">
      <h1 className="text-2xl font-bold mb-6">🏏 Cricket Matches</h1>

      {matches.length === 0 ? (
        <p className="text-gray-400">No cricket matches available</p>
      ) : (
        <MatchRow
          title="All Cricket Matches"
          matches={matches}
          showTime
        />
      )}
    </div>
  );
}
