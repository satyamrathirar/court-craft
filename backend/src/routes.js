import express from "express";
import { getAvailability } from "./availability/availability.controller.js";
import { previewPrice } from "./pricing/pricing.controller.js";
import { book } from "./booking/booking.controller.js";
import { getBookings, cancel } from "./booking/booking.controller.js";
import { getCoaches } from "./coach/coach.controller.js";
import { getCoachesAvailability } from "./coach/coach.controller.js";

const router = express.Router();

router.get("/coaches/availability", getCoachesAvailability);    
router.get("/coaches", getCoaches); 
router.get("/availability", getAvailability);
router.post("/pricing/preview", previewPrice);
router.post("/bookings", book);
router.get("/bookings", getBookings);
router.delete("/bookings/:id", cancel);

export default router;
