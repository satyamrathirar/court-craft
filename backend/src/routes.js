import express from "express";
import { getAvailability } from "./availability/availability.controller.js";
import { previewPrice } from "./pricing/pricing.controller.js";
import { book } from "./booking/booking.controller.js";
import { getBookings, cancel } from "./booking/booking.controller.js";
  

const router = express.Router();

router.get("/availability", getAvailability);
router.post("/pricing/preview", previewPrice);
router.post("/bookings", book);
router.get("/bookings", getBookings);
router.delete("/bookings/:id", cancel);

export default router;
