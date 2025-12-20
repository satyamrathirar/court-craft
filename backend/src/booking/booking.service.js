import db from "../db.js";


import {
  COURT_AVAILABILITY_SQL,
  COACH_AVAILABILITY_SQL,
  EQUIPMENT_USAGE_SQL,
  COACH_SCHEDULE_SQL
} from "./booking.sql.js";

import { calculatePrice } from "../pricing/pricing.service.js";


export async function createBooking(input) {
  const conn = await db.getConnection();

  try {
    await conn.beginTransaction();

    // 1. Court availability
    const [courtConflict] = await conn.query(
      COURT_AVAILABILITY_SQL,
      [input.courtId, input.date, input.startHour, input.endHour]
    );
    if (courtConflict.length) {
      throw new Error("Court not available");
    }

    // 2. Coach availability
let coach = null;

if (input.coachId) {
  const bookingDate = new Date(input.date);
  let dayOfWeek = bookingDate.getDay(); // 0 = Sunday
  dayOfWeek = dayOfWeek === 0 ? 7 : dayOfWeek;

  // 2a. Check coach working schedule
  const [schedule] = await conn.query(
    COACH_SCHEDULE_SQL,
    [
      input.coachId,
      dayOfWeek,
      input.startHour,
      input.endHour
    ]
  );

  if (schedule.length === 0) {
    throw new Error("Coach not available during this time");
  }

  // 2b. Check overlapping bookings
  const [coachConflict] = await conn.query(
    COACH_AVAILABILITY_SQL,
    [
      input.coachId,
      input.date,
      input.startHour,
      input.endHour
    ]
  );

  if (coachConflict.length) {
    throw new Error("Coach already booked");
  }

  // 2c. Fetch coach info
  const [[coachRow]] = await conn.query(
    `SELECT id, hourly_rate FROM coaches WHERE id = ? AND is_active = true`,
    [input.coachId]
  );

  coach = {
    id: coachRow.id,
    hourlyRate: coachRow.hourly_rate
  };
}


    // 3. Equipment availability
    const equipments = [];
    for (const eq of input.equipments || []) {
      const [[equipment]] = await conn.query(
        `SELECT total_quantity FROM equipment WHERE id = ?`,
        [eq.id]
      );

      const [[usage]] = await conn.query(
        EQUIPMENT_USAGE_SQL,
        [eq.id, input.date, input.startHour, input.endHour]
      );

      const used = usage.used || 0;
      if (used + eq.qty > equipment.total_quantity) {
        throw new Error("Equipment not available");
      }

      equipments.push({
        id: eq.id,
        qty: eq.qty,
        price: 100 // fixed for assignment
      });
    }

    // 4. Court info
    const [[court]] = await conn.query(
      `SELECT id, type FROM courts WHERE id = ?`,
      [input.courtId]
    );

    // 5. Pricing
    const pricing = await calculatePrice({
      date: input.date,
      startHour: input.startHour,
      endHour: input.endHour,
      court,
      equipments,
      coach
    });

    // 6. Insert booking
    const [result] = await conn.query(
      `INSERT INTO bookings
        (date, start_hour, end_hour, total_price, status, court_id, coach_id)
       VALUES (?, ?, ?, ?, 'CONFIRMED', ?, ?)`,
      [
        input.date,
        input.startHour,
        input.endHour,
        pricing.total,
        input.courtId,
        input.coachId || null
      ]
    );

    const bookingId = result.insertId;

    // 7. Insert equipment usage
    for (const eq of equipments) {
      await conn.query(
        `INSERT INTO booking_equipment
         (booking_id, equipment_id, quantity)
         VALUES (?, ?, ?)`,
        [bookingId, eq.id, eq.qty]
      );
    }

    await conn.commit();

    return {
      bookingId,
      total: pricing.total,
      breakdown: pricing.breakdown
    };

  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

import {
    GET_ALL_BOOKINGS_SQL,
    CANCEL_BOOKING_SQL
  } from "./booking.sql.js";
  
  export async function getBookingHistory() {
    const [rows] = await db.query(GET_ALL_BOOKINGS_SQL);
    return rows;
  }
  
  export async function cancelBooking(bookingId) {
    const [result] = await db.query(
      CANCEL_BOOKING_SQL,
      [bookingId]
    );
  
    if (result.affectedRows === 0) {
      throw new Error("Booking not found or already cancelled");
    }
  
    return { success: true };
  }
  