import db from "#db/client";
import { createTask } from "#db/queries/tasks";
import { createUser } from "#db/queries/users";
import { createUserTask } from "#db/queries/usertasks";

(async () => {
  await db.connect();
  await seed();
  await db.end();
  console.log("🌱 Database seeded.");
})();

///Seed 1 User with 3 Tasks.

async function seed() {
  const user = await createUser("username", "password");
  for (let i = 1; i <= 3; i++) {
    await createTask("title" + i, "done" + i, user.id);
    await createUserTask("title" + i, "done" + i, user.id);
  }
}