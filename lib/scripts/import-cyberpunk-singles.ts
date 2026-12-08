import fs from "node:fs/promises";
import { loadEnvConfig } from "@next/env";

loadEnvConfig(process.cwd());

async function importCyberpunkSingles() {
  try {
    // Load these AFTER the environment variables
    const { db } = await import("../db/db");
    const { CyberpunkSingles } = await import("../db/schema");
    const { mapCyberpunkSingleToDb } = await import("../mappers/cyberpunk_singles");

    const file = await fs.readFile(
      "data/cyberpunk-cards.json",
      "utf8",
    );

    const cards: any[] = JSON.parse(file);

    if (!Array.isArray(cards)) {
      throw new Error("Cyberpunk card data is not an array.");
    }

    console.log(`Found ${cards.length} Cyberpunk cards.`);

    const existing = await db
      .select({ cyberpunkId: CyberpunkSingles.cyberpunkId })
      .from(CyberpunkSingles);

    const existingIds = new Set(
      existing.map((card) => card.cyberpunkId),
    );

    let imported = 0;
    let skipped = 0;

    for (const single of cards) {
      if (existingIds.has(single.id)) {
        skipped++;
        continue;
      }

      await db
        .insert(CyberpunkSingles)
        .values(mapCyberpunkSingleToDb(single))
        .onConflictDoNothing();

      existingIds.add(single.id);
      imported++;
    }

    console.log("CYBERPUNK IMPORT COMPLETE");
    console.log(`Imported: ${imported}`);
    console.log(`Skipped: ${skipped}`);
  } catch (error) {
    console.error("CYBERPUNK IMPORT ERROR:", error);
    process.exitCode = 1;
  }
}

importCyberpunkSingles();