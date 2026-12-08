import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

async function createAdmin() {
  const { db } = await import("../../lib/db/db");
  const { Admins } = await import("../../lib/db/schema/admins");

  await db.insert(Admins).values({
    username: "thecardboardhideout",
    passwordHash: "$2b$10$Bmic6Ui/uEtPfKPHS4/R3eDSm1WEx14rMFjyoLWf4IgtWWT1aa62m",
  });

  console.log("Admin account created!");
}

createAdmin().catch((error) => {
  console.error("Failed to create admin:", error);
  process.exit(1);
});