import { NextResponse } from "next/server";

export async function GET(request) {
  // Example: Premier League - allow client to request seasons (2021-2023 supported on free plan)
  const leagueId = 39;

  // Read season from query string: /api/standings?season=2022
  const url = new URL(request.url);
  const seasonParam = url.searchParams.get("season");
  const season = seasonParam || "2023";

  const res = await fetch(`https://v3.football.api-sports.io/standings?league=${leagueId}&season=${season}`, {
    headers: {
      "x-rapidapi-key": process.env.API_FOOTBALL_KEY,
      "x-rapidapi-host": "v3.football.api-sports.io"
    }
  });

  const data = await res.json();
  return NextResponse.json(data);
}
