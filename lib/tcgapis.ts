
const BASE_URL = process.env.TCGAPIS_BASE_URL;
const API_KEY = process.env.TCGAPIS_API_KEY;

export async function getTCGAPIGames() {
  if (!BASE_URL || !API_KEY) {
    throw new Error("Missing TCGAPIs environment variables");
  }

  const response = await fetch(`${BASE_URL}/games?limit=100`, {
    headers: {
      "x-api-key": API_KEY,
    },
    cache: "no-store",
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.error || "TCGAPIs request failed");
  }

  return data.data;
}
