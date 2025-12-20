import { createBooking } from "./booking.service.js";

export async function book(req, res) {
  try {
    const result = await createBooking(req.body);
    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

import {
    getBookingHistory,
    cancelBooking
  } from "./booking.service.js";
  
  export async function getBookings(req, res) {
    try {
      const bookings = await getBookingHistory();
      res.json(bookings);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
  
  export async function cancel(req, res) {
    try {
      const bookingId = req.params.id;
      const result = await cancelBooking(bookingId);
      res.json(result);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
  