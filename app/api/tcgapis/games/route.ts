import { NextResponse } from "next/server";
import { getTCGAPIGames } from "../../../../lib/tcgapis";

export async function GET() {
  try {
    const games = await getTCGAPIGames();

    return NextResponse.json({ games });
  } catch (error) {
    console.error("TCGAPIs Error:", error);

    return NextResponse.json(
      { error: "Unable to retrieve games from TCGAPIs" },
      { status: 500 }
    );
  }
}