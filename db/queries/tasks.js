import db from "#db/client";
///write code to make test pass

export async function createTask(title, done, userId) {
  const sql = `
  INSERT INTO tasks
    (title, done, user_id)
  VALUES
    ($1, $2, $3)
  RETURNING *
  `;
  const {
    rows: [task],
  } = await db.query(sql, [title, done, userId]);
  return task;
}
// Ref: users.id < tasks.user_id [delete: cascade]



