import MatchCard from "./MatchCard";

export default function MatchRow({ title, matches, showTime = false }) {
  if (!matches.length) return null;

  return (
    <div className="mb-10 px-8">
      <h2 className="text-xl font-bold mb-4">{title}</h2>

      <div className="flex gap-5 overflow-x-auto scrollbar-hide">
        {matches.map((match, index) => (
          <MatchCard
            key={match.id}
            match={match}
            index={index}
            showTime={showTime}
          />
        ))}
      </div>
    </div>
  );
}


