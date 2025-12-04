import { NextResponse } from "next/server";

export async function GET(request) {
  // Accept season query param (defaults to 2023)
  const url = new URL(request.url);
  const seasonParam = url.searchParams.get("season");
  const season = seasonParam || "2023";

  const res = await fetch(`https://v3.football.api-sports.io/leagues?season=${season}`, {
    headers: {
      "x-rapidapi-key": process.env.API_FOOTBALL_KEY,
      "x-rapidapi-host": "v3.football.api-sports.io"
    }
  });

  const data = await res.json();
  return NextResponse.json(data);
}
