import express from "express";
import { getAvailability } from "./availability/availability.controller.js";
import { previewPrice } from "./pricing/pricing.controller.js";


const router = express.Router();

router.get("/availability", getAvailability);
router.post("/pricing/preview", previewPrice);

export default router;
