import { NextResponse } from "next/server";

const BASE_URL = process.env.TCGAPIS_BASE_URL;
const API_KEY = process.env.TCGAPIS_API_KEY;

export async function GET() {
  try {
    const response = await fetch(
      `${BASE_URL}/expansions/1?limit=25&offset=0`,
      {
        headers: {
          "x-api-key": API_KEY!,
        },
        cache: "no-store",
      }
    );

    const data = await response.json();

    return NextResponse.json(data);
  } catch (error) {
    console.error("TCGAPIs Error:", error);

    return NextResponse.json(
      { error: "Unable to retrieve expansions" },
      { status: 500 }
    );
  }
}