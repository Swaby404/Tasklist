import db from "#db/client";

import { createTask } from "#db/queries/tasks";
import { createUser } from "#db/queries/users";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

//CREATE A USER WITH 3 TASKS
async function seed() {
  for(let i = 1; i <= 1; i++){
 const user = await createUser("user " + i, "password");
 await createTask("Task 1", true, user.id);
 await createTask("Task 2", false, user.id);
 await createTask("Task 3", false, user.id);
}
 }
