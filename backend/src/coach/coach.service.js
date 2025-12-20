import db from "../db.js";

export async function getActiveCoaches() {
  const [rows] = await db.query(
    `SELECT id, name, hourly_rate FROM coaches WHERE is_active = true`
  );
  return rows;
}

export async function getCoachAvailability(date) {
  const bookingDate = new Date(date);
  let dayOfWeek = bookingDate.getDay(); // 0 = Sunday
  dayOfWeek = dayOfWeek === 0 ? 7 : dayOfWeek;

  const [rows] = await db.query(
    `
    SELECT
      c.id,
      c.name,
      c.hourly_rate,
      ca.start_hour,
      ca.end_hour
    FROM coaches c
    LEFT JOIN coach_availability ca
      ON ca.coach_id = c.id
      AND ca.day_of_week = ?
    WHERE c.is_active = true
    `,
    [dayOfWeek]
  );

  // Group availability per coach
  const map = {};
  for (const r of rows) {
    if (!map[r.id]) {
      map[r.id] = {
        id: r.id,
        name: r.name,
        hourly_rate: r.hourly_rate,
        availability: []
      };
    }

    if (r.start_hour !== null) {
      map[r.id].availability.push({
        start: r.start_hour,
        end: r.end_hour
      });
    }
  }

  return Object.values(map);
}
