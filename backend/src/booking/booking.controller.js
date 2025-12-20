import { createBooking } from "./booking.service.js";

export async function book(req, res) {
  try {
    const result = await createBooking(req.body);
    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}
