import { NextResponse } from "next/server";

export async function GET() {
  try {
    const response = await fetch(
      `${process.env.TCGAPIS_BASE_URL}/search?q=Starter%20Deck&game=1&limit=10`,
      {
        headers: {
          "x-api-key": process.env.TCGAPIS_API_KEY!,
        },
        cache: "no-store",
      }
    );

    const data = await response.json();

    return NextResponse.json(data);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Search failed" },
      { status: 500 }
    );
  }
}