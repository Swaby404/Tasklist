import db from "#db/client";

export async function createUserTask(title, done, userId) {
  const sql = `
  INSERT INTO user_tasks
    (title, done, user_id)
  VALUES
    ($1, $2, $3)
  RETURNING *
  `;
  const {
    rows: [userTask],
  } = await db.query(sql, [title, done, userId]);
  return userTask;
}
