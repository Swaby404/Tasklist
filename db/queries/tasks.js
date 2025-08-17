import db from "#db/client";


export async function createTask(title, done, user_Id) {
  const sql = `
  INSERT INTO tasks
    (title, done, user_id)
  VALUES
    ($1, $2, $3)
  RETURNING *
  `;
  const {
    rows: [task],
  } = await db.query(sql, [title, done, user_Id]);
  return task;
}

export async function getTaskById(id) {
  const {
    rows: [task],
  } = await db.query(
    `SELECT id, title, done, user_id FROM tasks WHERE id = $1`,
    [id],
  );
  return task || null;
}
 
export async function updateTask(id, title, done) {
  const sql = `
  UPDATE tasks
  SET title = $1, done = $2
  WHERE id = $3
  RETURNING *
  `;
  const {
    rows: [task],
  } = await db.query(sql, [title, done, id]);
  return task;
}

export async function deleteTask(id) {
  const sql = `
  DELETE FROM tasks
  WHERE id = $1
  RETURNING *
  `;
  const {
    rows: [task],
  } = await db.query(sql, [id]);
  return task;
}
