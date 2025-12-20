import express from "express";
import { getAvailability } from "./availability/availability.controller.js";

const router = express.Router();

router.get("/availability", getAvailability);

export default router;
