import { readFile } from "node:fs/promises";
import { parseUsers } from "./user.js";

async function main(): Promise<void> {
  const path = process.argv[2];
  if (!path) {
    console.error("Usage: npm start -- <users.json>");
    process.exit(1);
  }

  const text = await readFile(path, "utf8");
  const result = parseUsers(text);

  if (!result.ok) {
    console.error(`Error: ${result.error}`);
    process.exit(1);
  }

  const byRole = new Map<string, number>();
  for (const user of result.users) {
    byRole.set(user.role, (byRole.get(user.role) ?? 0) + 1);
  }
  console.log(`Valid users: ${result.users.length}`);
  for (const [role, count] of byRole) {
    console.log(`  ${role}: ${count}`);
  }
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
