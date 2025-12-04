import { NextResponse } from "next/server";

export async function GET() {

  const leagueId = 39;
  const season = 2021;

  const res = await fetch(`https://v3.football.api-sports.io/standings?league=${leagueId}&season=${season}`, {
    headers: {
      "x-rapidapi-key": process.env.API_FOOTBALL_KEY,
      "x-rapidapi-host": "v3.football.api-sports.io"
    }
  });

  const data = await res.json();
  return NextResponse.json(data);
}
