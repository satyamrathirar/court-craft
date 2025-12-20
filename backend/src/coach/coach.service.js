import db from "../db.js";

export async function getActiveCoaches() {
  const [rows] = await db.query(
    `SELECT id, name, hourly_rate FROM coaches WHERE is_active = true`
  );
  return rows;
}
