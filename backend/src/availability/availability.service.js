import { db } from "../db.js";

/**
 * Returns availability of courts for a given date
 */
export async function getCourtAvailability(date) {
  // Fetch all active courts
  const [courts] = await db.query(
    `SELECT id, name, type
     FROM courts
     WHERE is_active = true`
  );

  // Fetch all bookings for that date
  const [bookings] = await db.query(
    `SELECT court_id, start_hour, end_hour
     FROM bookings
     WHERE date = ?
       AND status = 'CONFIRMED'`,
    [date]
  );

  // Define operating hours
  const OPEN_HOUR = 6;
  const CLOSE_HOUR = 22;

  const availability = [];

  for (let hour = OPEN_HOUR; hour < CLOSE_HOUR; hour++) {
    const slot = {
      startHour: hour,
      endHour: hour + 1,
      courts: []
    };

    for (const court of courts) {
      const isBooked = bookings.some(b =>
        b.court_id === court.id &&
        b.start_hour < hour + 1 &&
        b.end_hour > hour
      );

      slot.courts.push({
        courtId: court.id,
        name: court.name,
        type: court.type,
        available: !isBooked
      });
    }

    availability.push(slot);
  }

  return availability;
}
