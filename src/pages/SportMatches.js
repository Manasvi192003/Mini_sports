import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api";
import MatchCard from "../components/MatchCard";

export default function SportMatches() {
  const { sport } = useParams();
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    api.get(`/sports/${sport}`)
      .then(res => setMatches(res.data))
      .catch(err => console.error("API ERROR:", err));
  }, [sport]);

  return (
    <div className="px-8 py-6 text-white">
      <h1 className="text-2xl font-bold mb-6 capitalize">
        {sport} Matches
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {matches.map(match => (
          <MatchCard key={match.id} match={match} showTime />
        ))}
      </div>
    </div>
  );
}

