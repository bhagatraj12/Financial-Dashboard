import { db } from "./lib/prisma.js";

async function main() {
  const users = await db.user.findMany();
  console.log(users);
}

main().catch(console.error).finally(() => db.$disconnect());
