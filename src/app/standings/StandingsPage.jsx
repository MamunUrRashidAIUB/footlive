"use client";
import { useEffect, useState } from "react";

export default function StandingsPage() {
  const [standings, setStandings] = useState([]);
  const [season, setSeason] = useState(2023);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/standings?season=${season}`);
        if (!res.ok) {
          const msg = `/api/standings returned ${res.status}`;
          console.error(msg);
          setError(msg);
          setStandings([]);
          return;
        }

        const data = await res.json();

        // If API-Football returns an errors object (e.g. plan restriction), show it
        // Note: API sometimes returns an empty array for `errors` (Array(0)). Treat empty arrays/objects as no-error.
        const errors = data?.errors;
        const hasErrors = Boolean(errors) && (
          (Array.isArray(errors) && errors.length > 0) ||
          (!Array.isArray(errors) && typeof errors === 'object' && Object.keys(errors).length > 0)
        );
        if (hasErrors) {
          const planMsg = Array.isArray(errors) ? errors.join(', ') : (errors.plan || JSON.stringify(errors));
          console.warn("API returned errors:", errors);
          setError(planMsg);
          setStandings([]);
          return;
        }

        // API-Football returns nested array: data.response[0].league.standings[0]
        const extracted = data?.response?.[0]?.league?.standings?.[0];
        if (Array.isArray(extracted) && extracted.length > 0) {
          setStandings(extracted);
        } else {
          setStandings([]);
          setError("No standings available for this season. Try 2021-2023 or upgrade your API plan.");
        }
      } catch (err) {
        console.error("Failed to fetch standings:", err);
        setError(err.message || String(err));
        setStandings([]);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [season]);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="mx-auto text-3xl font-bold">League Standings</h1>
        <div className="flex items-center gap-2">
          <label htmlFor="season" className="text-sm text-white">Season:</label>
          <select
            id="season"
            value={season}
            onChange={(e) => setSeason(Number(e.target.value))}
            className="border bg-amber-950 rounded-md px-2 py-1 text-sm"
          >
            <option value={2023}>2023</option>
            <option value={2022}>2022</option>
            <option value={2021}>2021</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="p-6">Loading standings...</div>
      ) : error ? (
        <div className="p-6 text-red-600">{error}</div>
      ) : (
        <table className="mx-auto table-auto border border-gray-200 rounded-lg overflow-hidden">
          <thead className="bg-black">
            <tr className="text-white ">
              <th className="px-4 py-2">#</th>
              <th className="px-4 py-2">Team</th>
              <th className="px-4 py-2">P</th>
              <th className="px-4 py-2">W</th>
              <th className="px-4 py-2">D</th>
              <th className="px-4 py-2">L</th>
              <th className="px-4 py-2">GF</th>
              <th className="px-4 py-2">GA</th>
              <th className="px-4 py-2">Pts</th>
            </tr>
          </thead>
          <tbody>
            {standings.map((team) => (
              <tr key={team.team.id} className="border-b bg-amber-500 border-gray-200">
                <td className="px-4 py-2">{team.rank}</td>
                <td className="px-4 py-2 flex items-center gap-2">
                  <img src={team.team.logo} alt={team.team.name} className="w-6 h-6" />
                  {team.team.name}
                </td>
                <td className="px-4 py-2">{team.all.played}</td>
                <td className="px-4 py-2">{team.all.win}</td>
                <td className="px-4 py-2">{team.all.draw}</td>
                <td className="px-4 py-2">{team.all.lose}</td>
                <td className="px-4 py-2">{team.all.goals.for}</td>
                <td className="px-4 py-2">{team.all.goals.against}</td>
                <td className="px-4 py-2 font-bold">{team.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
