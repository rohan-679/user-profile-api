import { Pool } from "pg";

const db = new Pool({ connectionString: process.env.DATABASE_URL });

export type Profile = { name: string; bio: string };

/** Saves the profile to the database. Throws if the save fails. */
export async function updateUser(id: string, { name, bio }: Profile): Promise<void> {
  const result = await db.query("UPDATE users SET name = $1, bio = $2 WHERE id = $3", [name, bio, id]);
  if (result.rowCount === 0) throw new Error(`User ${id} not found`);
}

export async function findUserByToken(token: string): Promise<{ id: string } | undefined> {
  const result = await db.query("SELECT user_id AS id FROM sessions WHERE token = $1", [token]);
  return result.rows[0];
}
