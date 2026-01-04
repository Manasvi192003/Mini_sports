import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api";
import Navbar from "../components/Navbar";
import MatchRow from "../components/MatchRow";

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q");
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (query) {
      fetchResults();
    }
  }, [query]);

  const fetchResults = async () => {
    const res = await api.get(`/matches?search=${query}`);
    setResults(res.data);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">
      <Navbar />

      <div className="px-8 mt-6">
        <h2 className="text-xl font-bold mb-4">
          Results for "{query}"
        </h2>

        {results.length === 0 ? (
          <p className="text-gray-400">No matches found</p>
        ) : (
          <MatchRow
            title="Search Results"
            matches={results}
            showTime
          />
        )}
      </div>
    </div>
  );
}
